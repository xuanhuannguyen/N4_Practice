import { kanjiResources, lessons } from "./data.mjs";
import { grammarByLesson } from "./grammar-data.mjs";
import { grammarReferenceSections } from "./grammar-reference.mjs";

const STORAGE_KEY = "n4-web-progress-v1";

const studyLessons = lessons.map((lesson) => ({
  ...lesson,
  grammar: grammarByLesson[lesson.id] ?? lesson.grammar ?? [],
  sections: lesson.sections.map((section, sectionIndex) => ({
    ...section,
    items: section.items.map((item, itemIndex) => ({
      ...item,
      uid: `lesson-${lesson.id}-section-${sectionIndex + 1}-item-${itemIndex + 1}`,
    })),
  })),
}));

const allTerms = studyLessons.flatMap((lesson) =>
  lesson.sections.flatMap((section) => section.items)
);

const refs = {
  moduleSummary: document.querySelector("#module-summary"),
  lessonPanel: document.querySelector("#lesson-panel"),
  lessonList: document.querySelector("#lesson-list"),
  lessonCount: document.querySelector("#lesson-count"),
  globalProgress: document.querySelector("#global-progress"),
  overview: document.querySelector("#overview"),
  contentTabs: document.querySelector("#content-tabs"),
  contentArea: document.querySelector("#content-area"),
};

const state = {
  module: "vocab",
  lessonId: studyLessons[0]?.id ?? 1,
  tab: "vocabulary",
  flashcards: {
    queue: [],
    index: 0,
    showBack: false,
    mode: "all",
  },
  quiz: {
    questions: [],
    index: 0,
    score: 0,
    selected: null,
    finished: false,
  },
};

let storage = loadStorage();
let voiceCache = [];

function loadStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      flashcards: parsed.flashcards ?? {},
      quizzes: parsed.quizzes ?? {},
    };
  } catch {
    return { flashcards: {}, quizzes: {} };
  }
}

function saveStorage() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
}

function getCurrentLesson() {
  return studyLessons.find((lesson) => lesson.id === state.lessonId) ?? studyLessons[0];
}

function getLessonTerms(lesson) {
  return lesson.sections.flatMap((section) =>
    section.items.map((item) => ({
      ...item,
      sectionId: section.id,
      sectionTitle: section.title,
    }))
  );
}

function getLessonStats(lesson) {
  const terms = getLessonTerms(lesson);
  const known = terms.filter((termItem) => storage.flashcards[termItem.uid] === "known").length;
  const unknown = terms.filter((termItem) => storage.flashcards[termItem.uid] === "unknown").length;
  const untouched = terms.length - known - unknown;
  const percentValue = terms.length ? Math.round((known / terms.length) * 100) : 0;
  return { known, unknown, untouched, total: terms.length, percent: percentValue };
}

function getGlobalStats() {
  const totals = studyLessons.reduce(
    (acc, lesson) => {
      const stats = getLessonStats(lesson);
      acc.known += stats.known;
      acc.unknown += stats.unknown;
      acc.total += stats.total;
      return acc;
    },
    { known: 0, unknown: 0, total: 0 }
  );
  totals.untouched = totals.total - totals.known - totals.unknown;
  totals.percent = totals.total ? Math.round((totals.known / totals.total) * 100) : 0;
  return totals;
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function percent(value, total) {
  return total ? Math.round((value / total) * 100) : 0;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildFlashcardQueue(mode = "all") {
  const terms = shuffle([...getLessonTerms(getCurrentLesson())]);
  if (mode === "unknown") {
    return terms.filter((termItem) => storage.flashcards[termItem.uid] === "unknown");
  }
  return terms;
}

function resetFlashcards(mode = "all") {
  state.flashcards = {
    queue: buildFlashcardQueue(mode),
    index: 0,
    showBack: false,
    mode,
  };
}

function resetLessonProgress(lessonId) {
  const lesson = studyLessons.find((item) => item.id === lessonId);
  if (!lesson) return;
  getLessonTerms(lesson).forEach((termItem) => {
    delete storage.flashcards[termItem.uid];
  });
  delete storage.quizzes[String(lessonId)];
  saveStorage();
}

function buildQuizQuestions(lesson) {
  const lessonTerms = getLessonTerms(lesson);
  const selectedTerms = shuffle([...lessonTerms]);
  return selectedTerms.map((termItem) => {
    const distractors = shuffle(
      allTerms.filter(
        (candidate) =>
          candidate.uid !== termItem.uid && candidate.meaning !== termItem.meaning
      )
    )
      .slice(0, 3)
      .map((candidate) => candidate.meaning);
    return {
      term: termItem,
      options: shuffle([termItem.meaning, ...distractors]),
      explanation: `${termItem.word} (${termItem.reading}) nghĩa là "${termItem.meaning}".`,
    };
  });
}

function resetQuiz() {
  const lesson = getCurrentLesson();
  const questions = buildQuizQuestions(lesson);
  const storedQuiz = storage.quizzes[String(lesson.id)];
  if (storedQuiz && storedQuiz.total !== questions.length) {
    delete storage.quizzes[String(lesson.id)];
    saveStorage();
  }
  state.quiz = {
    questions,
    index: 0,
    score: 0,
    selected: null,
    finished: false,
  };
}

function selectLesson(lessonId) {
  state.lessonId = lessonId;
  state.tab = "vocabulary";
  resetFlashcards("all");
  resetQuiz();
  render();
}

function setModule(moduleId) {
  state.module = moduleId;
  if (moduleId === "vocab") {
    resetFlashcards("all");
    resetQuiz();
  }
  render();
}

function setTab(tabId) {
  state.tab = tabId;
  render();
}

function handleFlashcardResult(status) {
  const current = state.flashcards.queue[state.flashcards.index];
  if (!current) return;
  storage.flashcards[current.uid] = status;
  saveStorage();
  state.flashcards.showBack = false;
  state.flashcards.index += 1;
  render();
}

function answerQuiz(option) {
  if (state.quiz.finished || state.quiz.selected) return;
  const question = state.quiz.questions[state.quiz.index];
  if (!question) return;
  state.quiz.selected = option;
  if (option === question.term.meaning) {
    state.quiz.score += 1;
  }
  render();
}

function nextQuizQuestion() {
  if (!state.quiz.selected) return;
  if (state.quiz.index >= state.quiz.questions.length - 1) {
    state.quiz.finished = true;
    const result = {
      bestScore: Math.max(
        storage.quizzes[String(state.lessonId)]?.bestScore ?? 0,
        state.quiz.score
      ),
      lastScore: state.quiz.score,
      total: state.quiz.questions.length,
    };
    storage.quizzes[String(state.lessonId)] = result;
    saveStorage();
  } else {
    state.quiz.index += 1;
    state.quiz.selected = null;
  }
  render();
}

function bindStaticEvents() {
  document.querySelectorAll("[data-module-target]").forEach((button) => {
    button.addEventListener("click", () => {
      setModule(button.getAttribute("data-module-target"));
    });
  });

  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      setTab(button.getAttribute("data-tab"));
    });
  });

  if ("speechSynthesis" in window) {
    voiceCache = window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      voiceCache = window.speechSynthesis.getVoices();
    };
  }
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    window.alert("Trình duyệt hiện tại chưa hỗ trợ đọc từ vựng.");
    return;
  }

  const voice =
    voiceCache.find((item) => item.lang.toLowerCase().startsWith("ja")) ??
    voiceCache.find((item) => item.lang.toLowerCase().includes("ja")) ??
    null;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.95;
  if (voice) utterance.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function attachDynamicEvents() {
  refs.lessonList.querySelectorAll("[data-lesson-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectLesson(Number(button.getAttribute("data-lesson-id")));
    });
  });

  refs.contentArea.querySelectorAll("[data-speak]").forEach((button) => {
    button.addEventListener("click", () => {
      speak(button.getAttribute("data-speak"));
    });
  });

  refs.contentArea.querySelectorAll("[data-flash-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-flash-action");
      if (action === "flip") {
        state.flashcards.showBack = !state.flashcards.showBack;
      }
      if (action === "known") return handleFlashcardResult("known");
      if (action === "unknown") return handleFlashcardResult("unknown");
      if (action === "review-unknown") resetFlashcards("unknown");
      if (action === "restart") resetFlashcards("all");
      if (action === "reset-progress") {
        resetLessonProgress(state.lessonId);
        resetFlashcards("all");
        resetQuiz();
      }
      render();
    });
  });

  refs.contentArea.querySelectorAll("[data-quiz-option]").forEach((button) => {
    button.addEventListener("click", () => {
      answerQuiz(button.getAttribute("data-quiz-option"));
    });
  });

  refs.contentArea.querySelectorAll("[data-quiz-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-quiz-action");
      if (action === "next") nextQuizQuestion();
      if (action === "restart") resetQuiz();
      if (action === "reset-progress") {
        delete storage.quizzes[String(state.lessonId)];
        saveStorage();
        resetQuiz();
      }
      render();
    });
  });
}

function renderLessonList() {
  if (state.module !== "vocab") {
    refs.lessonList.innerHTML = "";
    refs.lessonCount.textContent = "";
    return;
  }

  refs.lessonCount.textContent = `${studyLessons.length} bài`;
  refs.lessonList.innerHTML = studyLessons
    .map((lesson) => {
      const stats = getLessonStats(lesson);
      return `
        <button
          type="button"
          class="lesson-button ${lesson.id === state.lessonId ? "active" : ""}"
          data-lesson-id="${lesson.id}"
        >
          <strong>${lesson.title} • ${escapeHtml(lesson.theme)}</strong>
          <span>${escapeHtml(lesson.summary)}</span>
          <span class="lesson-meta">
            <span class="small-badge">${lesson.sections.length} phần từ vựng</span>
            <span class="lesson-progress">Biết ${stats.known}/${stats.total}</span>
          </span>
        </button>
      `;
    })
    .join("");
}

function renderOverview() {
  if (state.module === "kanji") {
    refs.overview.innerHTML = `
      <h2>Khung Kanji đã sẵn sàng</h2>
      <p>
        Hiện tại website tập trung hoàn chỉnh phần <strong>Từ vựng &amp; Ngữ pháp</strong>.
        Mục Kanji vẫn được giữ sẵn để bạn mở rộng sau với cùng kiểu bài học, flashcard,
        trắc nghiệm và theo dõi tiến độ.
      </p>
      <div class="overview-grid">
        <article class="metric-card">
          <span class="label">Tài liệu Kanji hiện có</span>
          <span class="value">${kanjiResources.length} PDF</span>
        </article>
        <article class="metric-card">
          <span class="label">Mở rộng tiếp theo</span>
          <span class="value">Âm On/Kun + ví dụ</span>
        </article>
        <article class="metric-card">
          <span class="label">Khả năng tái sử dụng</span>
          <span class="value">100% UI hiện tại</span>
        </article>
      </div>
    `;
    return;
  }

  if (state.tab === "reference") {
    const pairCount =
      grammarReferenceSections.find((section) => section.id === "transitive-intransitive")
        ?.tables?.[0]?.rows?.length ?? 0;
    const formCount =
      grammarReferenceSections.find((section) => section.id === "verb-conjugation")?.tables?.[1]
        ?.rows?.length ?? 0;
    refs.overview.innerHTML = `
      <h2>Tổng hợp ngữ pháp mở rộng</h2>
      <p>
        Phần này tách riêng khỏi 15 bài để gom những nội dung nền tảng dễ tra cứu lại nhanh:
        cặp tự động từ - tha động từ, bảng chia động từ, so sánh mẫu điều kiện và hệ thống
        kính ngữ - khiêm nhường ngữ.
      </p>
      <div class="overview-grid">
        <article class="metric-card">
          <span class="label">Chuyên đề tổng hợp</span>
          <span class="value">${grammarReferenceSections.length}</span>
        </article>
        <article class="metric-card">
          <span class="label">Cặp tự / tha động từ</span>
          <span class="value">${pairCount}</span>
        </article>
        <article class="metric-card">
          <span class="label">Thể động từ đã gom</span>
          <span class="value">${formCount}</span>
        </article>
      </div>
    `;
    return;
  }

  const lesson = getCurrentLesson();
  const stats = getLessonStats(lesson);
  refs.overview.innerHTML = `
    <h2>${lesson.title} • ${escapeHtml(lesson.theme)}</h2>
    <p>${escapeHtml(lesson.summary)}</p>
    <div class="overview-grid">
      <article class="metric-card">
        <span class="label">Tổng từ đang học</span>
        <span class="value">${stats.total}</span>
      </article>
      <article class="metric-card">
        <span class="label">Đã đánh dấu biết</span>
        <span class="value">${stats.known}</span>
      </article>
      <article class="metric-card">
        <span class="label">Mẫu ngữ pháp</span>
        <span class="value">${lesson.grammar.length}</span>
      </article>
    </div>
  `;
}

function renderGlobalProgress() {
  if (state.module === "kanji") {
    refs.globalProgress.innerHTML = `
      <div class="global-progress-grid">
        <div class="metric-card">
          <span class="label">Tài liệu đã nhận diện</span>
          <span class="value">${kanjiResources.length}</span>
        </div>
        <p class="muted">
          Khi làm tiếp phần Kanji, bạn có thể tái sử dụng đúng bộ flashcard, quiz
          và logic lưu tiến độ đang dùng cho từ vựng.
        </p>
      </div>
    `;
    return;
  }

  if (state.tab === "reference") {
    refs.globalProgress.innerHTML = `
      <div class="global-progress-grid">
        <div class="metric-card">
          <span class="label">Kiểu nội dung</span>
          <span class="value">Tra cứu</span>
        </div>
        <p class="muted">
          Tab này không chấm điểm hay lưu tiến độ. Mục tiêu là để bạn mở nhanh lại các bảng
          khó nhớ như <strong>tự - tha động từ</strong>, <strong>chia động từ</strong> và
          <strong>kính ngữ / khiêm nhường</strong> khi cần ôn sâu.
        </p>
      </div>
    `;
    return;
  }

  const globalStats = getGlobalStats();
  const currentQuiz = storage.quizzes[String(state.lessonId)];
  refs.globalProgress.innerHTML = `
    <div class="global-progress-grid">
      <div class="metric-card">
        <span class="label">Tổng từ biết</span>
        <span class="value">${globalStats.known}/${globalStats.total}</span>
      </div>
      <div class="progress-bars">
        <div>
          <div class="progress-line">
            <span>Hoàn thành flashcard</span>
            <strong>${globalStats.percent}%</strong>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${globalStats.percent}%"></div>
          </div>
        </div>
      </div>
      <p class="muted">
        Chưa biết: <strong>${globalStats.unknown}</strong> • Chưa ôn:
        <strong>${globalStats.untouched}</strong>
      </p>
      <p class="muted">
        Điểm quiz tốt nhất của bài hiện tại:
        <strong>${currentQuiz ? `${currentQuiz.bestScore}/${currentQuiz.total}` : "chưa có"}</strong>
      </p>
    </div>
  `;
}

function renderVocabularyTab(lesson) {
  return lesson.sections
    .map(
      (section) => `
        <section class="section-card">
          <div class="section-header">
            <div>
              <h2>${section.title} • ${escapeHtml(section.focus)}</h2>
              <p>
                Danh sách đầy đủ được dựng từ toàn bộ dữ liệu bài hiện tại. Ví dụ ngắn trong từng
                thẻ là ví dụ hỗ trợ ghi nhớ nhanh để bạn không cần rời bài học khi ôn.
              </p>
            </div>
            <div class="resource-row">
              <span class="small-badge">${section.items.length} từ</span>
            </div>
          </div>
          <div class="vocab-list">
            ${section.items
              .map(
                (item) => `
                  <article class="vocab-card">
                    <div class="vocab-top">
                      <div>
                        <span class="word">${escapeHtml(item.word)}</span>
                        <span class="reading">${escapeHtml(item.reading)}</span>
                      </div>
                      <button
                        type="button"
                        class="speak-btn"
                        data-speak="${escapeHtml(item.reading || item.word)}"
                      >
                        Nghe từ
                      </button>
                    </div>
                    <p class="meaning">${escapeHtml(item.meaning)}</p>
                    <p class="example">
                      <strong>Ví dụ:</strong> ${escapeHtml(item.exampleJa)}<br />
                      <span class="muted">${escapeHtml(item.exampleVi)}</span>
                    </p>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
      `
    )
    .join("");
}

function renderFlashcards(lesson) {
  const stats = getLessonStats(lesson);
  const queue = state.flashcards.queue;
  const current = queue[state.flashcards.index];
  const remaining = Math.max(queue.length - state.flashcards.index, 0);
  const statusView = current ? storage.flashcards[current.uid] : null;
  const completion = percent(state.flashcards.index, Math.max(queue.length, 1));

  const cardInner = current
    ? `
      <div class="flashcard">
        <div class="flashcard-face">${escapeHtml(current.word)}</div>
        <div class="flashcard-reading">${escapeHtml(current.reading)}</div>
        ${
          state.flashcards.showBack
            ? `<div class="flashcard-details">
                <p><strong>Nghĩa:</strong> ${escapeHtml(current.meaning)}</p>
                <p><strong>Ví dụ:</strong> ${escapeHtml(current.exampleJa)}</p>
                <p class="muted">${escapeHtml(current.exampleVi)}</p>
                <p class="muted">Phần: ${escapeHtml(current.sectionTitle)}</p>
              </div>`
            : `<div class="flashcard-details">
                <p>Lật thẻ để xem nghĩa, ví dụ và phần bài học tương ứng.</p>
              </div>`
        }
      </div>
      <div class="flashcard-actions">
        <button type="button" class="action-btn" data-flash-action="flip">
          ${state.flashcards.showBack ? "Ẩn mặt sau" : "Lật thẻ"}
        </button>
        <button type="button" class="action-btn primary" data-flash-action="known">
          Biết
        </button>
        <button type="button" class="action-btn warning" data-flash-action="unknown">
          Chưa biết
        </button>
        <button
          type="button"
          class="speak-btn"
          data-speak="${escapeHtml(current.reading || current.word)}"
        >
          Nghe từ
        </button>
      </div>
      <p class="muted">
        ${
          statusView
            ? `Trạng thái hiện tại của thẻ này: ${statusView === "known" ? "đã biết" : "chưa biết"}`
            : "Thẻ này chưa có trạng thái."
        }
      </p>
    `
    : `
      <div class="empty-state">
        <h3>${state.flashcards.mode === "unknown" ? "Bạn đã ôn hết nhóm chưa biết" : "Đã học xong lượt flashcard"}</h3>
        <p class="muted">
          Bạn có thể ôn lại nhóm <strong>chưa biết</strong>, làm lại toàn bộ bộ thẻ hoặc reset
          tiến độ của riêng bài này.
        </p>
      </div>
      <div class="reset-actions">
        <button type="button" class="action-btn" data-flash-action="review-unknown">
          Ôn lại từ chưa biết
        </button>
        <button type="button" class="action-btn primary" data-flash-action="restart">
          Làm lại toàn bộ flashcard
        </button>
        <button type="button" class="action-btn warning" data-flash-action="reset-progress">
          Reset tiến độ bài này
        </button>
      </div>
    `;

  return `
    <section class="flashcard-panel">
      <div class="section-header">
        <div>
          <h2>Flashcard theo bài</h2>
          <p>
            Chấm nhanh từng thẻ thành <strong>Biết</strong> hoặc <strong>Chưa biết</strong>.
            Dữ liệu sẽ được lưu lại trên trình duyệt bằng localStorage.
          </p>
        </div>
      </div>
      <div class="flashcard-layout">
        <div>${cardInner}</div>
        <div class="metric-card">
          <h3>Tiến độ flashcard</h3>
          <div class="progress-bars">
            <div>
              <div class="progress-line">
                <span>Đang đi qua bộ thẻ</span>
                <strong>${completion}%</strong>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${completion}%"></div>
              </div>
            </div>
          </div>
          <p class="muted">Còn lại trong lượt hiện tại: <strong>${remaining}</strong></p>
          <p class="muted">Biết: <strong>${stats.known}</strong></p>
          <p class="muted">Chưa biết: <strong>${stats.unknown}</strong></p>
          <p class="muted">Chưa chạm tới: <strong>${stats.untouched}</strong></p>
          <div class="reset-actions">
            <button type="button" class="mini-link" data-flash-action="review-unknown">
              Ôn lại chưa biết
            </button>
            <button type="button" class="mini-link" data-flash-action="restart">
              Xáo lại từ đầu
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderQuiz(lesson) {
  const question = state.quiz.questions[state.quiz.index];
  const storedQuiz = storage.quizzes[String(lesson.id)];
  if (state.quiz.finished || !question) {
    return `
      <section class="quiz-panel">
        <div class="section-header">
          <div>
            <h2>Trắc nghiệm 4 đáp án</h2>
            <p>Kết thúc lượt làm. Bạn có thể làm lại để kiểm tra mức nhớ của mình.</p>
          </div>
        </div>
        <div class="empty-state">
          <h3>Điểm hiện tại: ${state.quiz.score}/${state.quiz.questions.length}</h3>
          <p class="muted">
            Điểm tốt nhất của bài này:
            <strong>${storedQuiz ? `${storedQuiz.bestScore}/${storedQuiz.total}` : "chưa có"}</strong>
          </p>
        </div>
        <div class="quiz-actions">
          <button type="button" class="action-btn primary" data-quiz-action="restart">
            Làm lại trắc nghiệm
          </button>
          <button type="button" class="action-btn warning" data-quiz-action="reset-progress">
            Reset điểm quiz bài này
          </button>
        </div>
      </section>
    `;
  }

  const answered = Boolean(state.quiz.selected);
  const isCorrect = state.quiz.selected === question.term.meaning;
  const answeredWrongCount = state.quiz.index - state.quiz.score + (answered && !isCorrect ? 1 : 0);
  const progressValue = percent(state.quiz.index, Math.max(state.quiz.questions.length - 1, 1));

  return `
    <section class="quiz-panel">
      <div class="section-header">
        <div>
          <h2>Trắc nghiệm 4 đáp án</h2>
          <p>
            Mỗi câu hỏi lấy một từ trong bài hiện tại và tạo ra 4 đáp án. Bộ quiz giờ dùng
            toàn bộ từ vựng của bài thay vì chỉ một phần ngắn.
          </p>
        </div>
        <span class="small-badge">
          Câu ${state.quiz.index + 1}/${state.quiz.questions.length}
        </span>
      </div>
      <div class="quiz-layout">
        <div class="quiz-question-card">
          <h3>Chọn nghĩa đúng của từ sau</h3>
          <span class="quiz-word">${escapeHtml(question.term.word)}</span>
          <p class="muted">Cách đọc: ${escapeHtml(question.term.reading)}</p>
          <div class="quiz-options">
            ${question.options
              .map((option) => {
                const classes = [
                  "quiz-option",
                  answered && option === question.term.meaning ? "correct" : "",
                  answered && state.quiz.selected === option && option !== question.term.meaning
                    ? "incorrect"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return `
                  <button
                    type="button"
                    class="${classes}"
                    data-quiz-option="${escapeHtml(option)}"
                    ${answered ? "disabled" : ""}
                  >
                    ${escapeHtml(option)}
                  </button>
                `;
              })
              .join("")}
          </div>
          ${
            answered
              ? `<div class="quiz-feedback">
                  <strong>${isCorrect ? "Chính xác" : "Chưa đúng"}</strong><br />
                  ${escapeHtml(question.explanation)}
                  <div class="quiz-actions">
                    <button type="button" class="action-btn primary" data-quiz-action="next">
                      ${state.quiz.index === state.quiz.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo"}
                    </button>
                  </div>
                </div>`
              : ""
          }
        </div>
        <div class="metric-card">
          <h3>Điểm hiện tại</h3>
          <p class="muted">Đúng: <strong>${state.quiz.score}</strong></p>
          <p class="muted">Sai: <strong>${answeredWrongCount}</strong></p>
          <p class="muted">
            Điểm tốt nhất:
            <strong>${storedQuiz ? `${storedQuiz.bestScore}/${storedQuiz.total}` : "chưa có"}</strong>
          </p>
          <div class="progress-bars">
            <div>
              <div class="progress-line">
                <span>Tiến độ bài quiz</span>
                <strong>${progressValue}%</strong>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${progressValue}%"></div>
              </div>
            </div>
          </div>
          <div class="quiz-actions">
            <button type="button" class="mini-link" data-quiz-action="restart">
              Tạo bộ câu hỏi mới
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderReviewTab(lesson) {
  return `${renderFlashcards(lesson)}${renderQuiz(lesson)}`;
}

function renderGrammarTab(lesson) {
  return `
    <section class="section-card">
      <div class="section-header">
        <div>
          <h2>Ngữ pháp theo bài</h2>
          <p>
            Mỗi bài chỉ giữ phần ngữ pháp bám theo đúng nội dung bài học hiện tại: ý nghĩa,
            cấu trúc, lưu ý và ví dụ minh họa. Các bảng tổng hợp lớn như tự động từ - tha động từ,
            bảng chia động từ và so sánh mẫu điều kiện đã được tách riêng sang tab
            <strong>Tổng hợp mở rộng</strong> để dễ tra cứu hơn.
          </p>
        </div>
        <span class="small-badge">${lesson.grammar.length} mẫu</span>
      </div>
      <div class="grammar-grid">
        ${lesson.grammar
          .map(
            (item) => `
              <article class="grammar-card">
                <span class="pattern">${escapeHtml(item.pattern)}</span>
                <h3>${escapeHtml(item.meaning)}</h3>
                <dl>
                  <dt>Cấu trúc</dt>
                  <dd>${escapeHtml(item.structure)}</dd>
                  <dt>Lưu ý</dt>
                  <dd>${escapeHtml(item.note)}</dd>
                  <dt>Chú ý</dt>
                  <dd>${escapeHtml(item.caution)}</dd>
                </dl>
                <div class="grammar-example">
                  ${item.examples
                    .map(
                      (entry) => `
                        <p>
                          <strong>${escapeHtml(entry.ja)}</strong><br />
                          <span class="muted">${escapeHtml(entry.vi)}</span>
                        </p>
                      `
                    )
                    .join("")}
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderReferenceTable(table) {
  return `
    <div class="reference-table-block">
      <div class="section-header compact">
        <div>
          <h3>${escapeHtml(table.title)}</h3>
          ${table.note ? `<p>${escapeHtml(table.note)}</p>` : ""}
        </div>
      </div>
      <div class="reference-table-wrap">
        <table class="reference-table">
          <thead>
            <tr>
              ${table.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${table.rows
              .map(
                (row) => `
                  <tr>
                    ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderReferenceTab() {
  return grammarReferenceSections
    .map(
      (section) => `
        <section class="section-card reference-section">
          <div class="section-header">
            <div>
              <h2>${escapeHtml(section.title)}</h2>
              <p>${escapeHtml(section.intro)}</p>
            </div>
            <span class="small-badge">${escapeHtml(section.badge)}</span>
          </div>
          ${
            section.highlights?.length
              ? `<ul class="detail-list">
                  ${section.highlights
                    .map((item) => `<li>${escapeHtml(item)}</li>`)
                    .join("")}
                </ul>`
              : ""
          }
          ${
            section.cards?.length
              ? `<div class="reference-grid">
                  ${section.cards
                    .map(
                      (card) => `
                        <article class="reference-card">
                          <h3>${escapeHtml(card.title)}</h3>
                          <p>${escapeHtml(card.body)}</p>
                          ${
                            card.examples?.length
                              ? `<ul class="detail-list compact">
                                  ${card.examples
                                    .map((example) => `<li>${escapeHtml(example)}</li>`)
                                    .join("")}
                                </ul>`
                              : ""
                          }
                        </article>
                      `
                    )
                    .join("")}
                </div>`
              : ""
          }
          ${(section.tables ?? []).map((table) => renderReferenceTable(table)).join("")}
        </section>
      `
    )
    .join("");
}

function renderKanjiModule() {
  refs.contentArea.innerHTML = `
    <section class="kanji-card">
      <h2>Kanji sẽ là bước tiếp theo</h2>
      <p>
        Phần Kanji hiện được để riêng đúng theo cấu trúc thư mục của bạn. Mình đã giữ sẵn
        khu vực này để sau đó bạn có thể làm theo cùng format: danh sách bài, học Kanji,
        flashcard, trắc nghiệm, ví dụ và theo dõi tiến độ.
      </p>
      <div class="resource-list">
        ${kanjiResources
          .map(
            (resource) => `
              <div class="resource-row">
                <div>
                  <strong>${escapeHtml(resource.title)}</strong>
                  <p class="muted">${escapeHtml(resource.note)}</p>
                </div>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderVocabModule() {
  const lesson = getCurrentLesson();
  if (state.tab === "vocabulary") {
    refs.contentArea.innerHTML = renderVocabularyTab(lesson);
  }
  if (state.tab === "review") {
    refs.contentArea.innerHTML = renderReviewTab(lesson);
  }
  if (state.tab === "grammar") {
    refs.contentArea.innerHTML = renderGrammarTab(lesson);
  }
  if (state.tab === "reference") {
    refs.contentArea.innerHTML = renderReferenceTab();
  }
}

function render() {
  document.querySelectorAll("[data-module-target]").forEach((button) => {
    button.classList.toggle(
      "active",
      button.getAttribute("data-module-target") === state.module
    );
  });

  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.classList.toggle("active", button.getAttribute("data-tab") === state.tab);
  });

  refs.lessonPanel.hidden = state.module !== "vocab";
  refs.contentTabs.hidden = state.module !== "vocab";
  refs.moduleSummary.textContent =
    state.module === "vocab"
      ? "15 bài học với từ vựng, ngữ pháp, flashcard, trắc nghiệm và mục tổng hợp mở rộng."
      : "Khung Kanji đã mở sẵn, hiện chờ bạn làm tiếp nội dung chi tiết.";

  renderLessonList();
  renderOverview();
  renderGlobalProgress();

  if (state.module === "kanji") {
    renderKanjiModule();
  } else {
    renderVocabModule();
  }

  attachDynamicEvents();
}

bindStaticEvents();
resetFlashcards("all");
resetQuiz();
render();
