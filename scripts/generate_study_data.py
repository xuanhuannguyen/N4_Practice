from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

import fitz


ROOT = Path(__file__).resolve().parents[1]
VOCAB_DIR = ROOT / "TuVung_NguPhap"
REVIEW_OCR = VOCAB_DIR / "review_ocr.txt"
DATA_FILE = ROOT / "data.mjs"

JP_RE = re.compile(r"[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff66-\uff9d々ァ-ヴヶ]")
LATIN_RE = re.compile(r"[A-Za-zÀ-ỹĂăÂâĐđÊêÔôƠơƯư]")
LESSON_MARKER_RE = re.compile("\u7b2c\\s*(\\d+)\\u8bfe")

SKIP_EXACT = {
    "Leave the first rating",
    "Students also studied",
    "Make a copy",
    "Save",
    "Groups",
    "Practice questions for this set",
    "Learn",
    "Study with Learn",
    "Preview",
    "Teacher",
    "More",
}

PDF_ORDER = [
    ("TuVung1_1.pdf", 1, "1.1"),
    ("TuVung1_2.pdf", 1, "1.2"),
    ("TuVung2_1.pdf", 2, "2.1"),
    ("TuVung2_2.pdf", 2, "2.2"),
    ("TuVung3_1.pdf", 3, "3.1"),
    ("TuVung3_2.pdf", 3, "3.2"),
    ("TuVung4_1.pdf", 4, "4.1"),
    ("TuVung4_2.pdf", 4, "4.2"),
    ("TuVung5_1.pdf", 5, "5.1"),
    ("TuVung5_2.pdf", 5, "5.2"),
    ("TuVung6_1.pdf", 6, "6.1"),
    ("TuVung6_2.pdf", 6, "6.2"),
    ("TuVung7_1.pdf", 7, "7.1"),
    ("TuVung7_2.pdf", 7, "7.2"),
    ("TuVung8_1.pdf", 8, "8.1"),
    ("TuVung8_2.pdf", 8, "8.2"),
    ("TuVung9_1.pdf", 9, "9.1"),
    ("TuVung9_2.pdf", 9, "9.2"),
    ("TuVung10.pdf", 10, "10"),
    ("TuVung11.pdf", 11, "11"),
    ("TuVung12_1.pdf", 12, "12.1"),
    ("TuVung12_2.pdf", 12, "12.2"),
    ("TuVung13.pdf", 13, "13"),
    ("TuVung14_1.pdf", 14, "14.1"),
    ("TuVung14_2.pdf", 14, "14.2"),
    ("TuVung15_1.pdf", 15, "15.1"),
    ("TuVung15_2.pdf", 15, "15.2"),
]


def load_base_data() -> dict:
    cmd = [
        "node",
        "--input-type=module",
        "--eval",
        (
            "import('./data.mjs').then((m) => "
            "console.log(JSON.stringify({kanjiResources: m.kanjiResources, lessons: m.lessons})))"
        ),
    ]
    raw = subprocess.check_output(cmd, cwd=ROOT, text=True, encoding="utf-8")
    return json.loads(raw)


def line_type(line: str) -> str:
    jp_count = len(JP_RE.findall(line))
    latin_count = len(LATIN_RE.findall(line))
    if jp_count and latin_count:
        return "jp" if jp_count > latin_count else "vi"
    if jp_count:
        return "jp"
    return "vi"


def should_skip(line: str) -> bool:
    s = line.strip()
    if not s:
        return True
    if s in SKIP_EXACT:
        return True
    if re.fullmatch(r"[\uedd9\uedda]+", s):
        return True
    if re.fullmatch(r"\d+( / \d+)?", s):
        return True
    if s.startswith("Terms in this set"):
        return True
    if s in {"1", "2", "3", "4", "Choose an answer", "Don't know?"}:
        return True
    lower = s.lower()
    if "kokokara" in lower or "kanji challenge" in lower or "dekiru" in lower or "jpd" in lower:
        return True
    if s.startswith("N4_"):
        return True
    return False


def normalize_word(text: str) -> str:
    text = text.replace("\ufeff", "").replace("М", "M").strip()
    text = re.sub(r"\s+", " ", text)
    text = re.sub(
        r"(?<=[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff66-\uff9d々ァ-ヴヶ（）()・～〜0-9％%/＋+−\-])\s+(?=[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff66-\uff9d々ァ-ヴヶ（）()・～〜0-9％%/＋+−\-])",
        "",
        text,
    )
    text = (
        text.replace("( ", "(")
        .replace(" )", ")")
        .replace("（ ", "（")
        .replace(" ）", "）")
        .replace("Ｃ", "C")
    )
    return text.strip()


def normalize_meaning(text: str) -> str:
    text = text.replace("\ufeff", "").replace("М", "M").strip()
    text = re.sub(r"\s+", " ", text)
    text = text.replace(" / ", " / ")
    text = text.replace(" ,", ",")
    text = text.replace("( ", "(").replace(" )", ")")
    return text.strip()


def is_vi_continuation(line: str, pending_vi: list[str]) -> bool:
    if not pending_vi:
        return False
    if len(line) <= 12 and (line.endswith(")") or line.endswith("）")):
        open_count = pending_vi[-1].count("(") + pending_vi[-1].count("（")
        close_count = pending_vi[-1].count(")") + pending_vi[-1].count("）")
        if open_count > close_count:
            return True
    return False


def parse_pairs(lines: list[str]) -> list[tuple[str, str]]:
    entries: list[tuple[str, str]] = []
    pending_jp: str | None = None
    pending_vi: list[str] = []

    for raw in lines:
        line = raw.strip().replace("\ufeff", "")
        if should_skip(line):
            continue

        current_type = line_type(line)
        if current_type == "jp":
            if pending_jp is not None and pending_vi and is_vi_continuation(line, pending_vi):
                pending_vi.append(line)
                continue

            if pending_jp is not None and pending_vi:
                entries.append((normalize_word(pending_jp), normalize_meaning(" ".join(pending_vi))))
                pending_vi = []
            elif pending_jp is not None and not pending_vi:
                pending_jp = normalize_word(f"{pending_jp} {line}")
                continue

            pending_jp = line
        else:
            if pending_jp is None:
                continue
            pending_vi.append(line)

    if pending_jp is not None and pending_vi:
        entries.append((normalize_word(pending_jp), normalize_meaning(" ".join(pending_vi))))

    deduped: list[tuple[str, str]] = []
    seen: set[tuple[str, str]] = set()
    for item in entries:
        if item not in seen:
            seen.add(item)
            deduped.append(item)
    return deduped


def split_word_and_reading(raw_word: str) -> tuple[str, str]:
    raw_word = normalize_word(raw_word)
    match = re.match(
        r"^([ぁ-んァ-ヶー・～〜\s]+)[(（]\s*([^\)）]+)\s*[\)）]$",
        raw_word,
    )
    if match:
        reading = normalize_word(match.group(1))
        word = normalize_word(match.group(2))
        if JP_RE.search(word) and word != reading:
            return word, reading
    return raw_word, raw_word


def make_example(word: str, meaning: str) -> tuple[str, str]:
    example_ja = f"この課では「{word}」ということばを勉強します。"
    example_vi = f'Trong bài này mình học từ "{word}", nghĩa là "{meaning}".'
    return example_ja, example_vi


def parse_vocab_pdf(pdf_path: Path) -> list[dict]:
    doc = fitz.open(pdf_path)
    all_lines: list[str] = []
    for page in doc:
        all_lines.extend([line for line in page.get_text("text").splitlines() if line.strip()])

    study_idx = next((i for i, line in enumerate(all_lines) if line.strip() == "Study with Learn"), None)
    choose_idx = next((i for i, line in enumerate(all_lines) if line.strip() == "Choose an answer"), None)
    dont_idx = next((i for i, line in enumerate(all_lines) if line.strip() == "Don't know?"), None)

    front = (
        all_lines[study_idx + 1 : choose_idx]
        if study_idx is not None and choose_idx is not None and choose_idx > study_idx
        else []
    )
    tail = all_lines[dont_idx + 1 :] if dont_idx is not None else []

    pairs = parse_pairs(front) + parse_pairs(tail)
    items: list[dict] = []
    seen_words: set[tuple[str, str]] = set()
    for raw_word, meaning in pairs:
        word, reading = split_word_and_reading(raw_word)
        example_ja, example_vi = make_example(word, meaning)
        key = (word, meaning)
        if key in seen_words:
            continue
        seen_words.add(key)
        items.append(
            {
                "word": word,
                "reading": reading,
                "meaning": meaning,
                "exampleJa": example_ja,
                "exampleVi": example_vi,
            }
        )
    return items


def section_title(section_id: str) -> str:
    return f"Từ vựng {section_id}"


def section_focus(file_name: str) -> str:
    return f"Dữ liệu đầy đủ từ {file_name}"


def build_sections() -> dict[int, list[dict]]:
    by_lesson: dict[int, list[dict]] = {}
    for file_name, lesson_id, section_id in PDF_ORDER:
        pdf_path = VOCAB_DIR / file_name
        items = parse_vocab_pdf(pdf_path)
        by_lesson.setdefault(lesson_id, []).append(
            {
                "id": section_id,
                "title": section_title(section_id),
                "focus": section_focus(file_name),
                "sourceFile": f"./TuVung_NguPhap/{file_name}",
                "items": items,
            }
        )
    return by_lesson


def clean_review_chunk(text: str) -> str:
    text = text.replace("\r", "")
    text = re.sub(r"--- PAGE \d+ ---", "", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def split_review_pages(text: str) -> dict[int, str]:
    parts = re.split(r"--- PAGE (\d+) ---", text)
    pages: dict[int, str] = {}
    for idx in range(1, len(parts), 2):
        page_no = int(parts[idx])
        pages[page_no] = clean_review_chunk(parts[idx + 1])
    return pages


def build_review_notes() -> dict[int, list[dict]]:
    if not REVIEW_OCR.exists():
        return {}

    text = REVIEW_OCR.read_text(encoding="utf-8")
    pages = split_review_pages(text)
    notes: dict[int, list[dict]] = {}

    markers = list(LESSON_MARKER_RE.finditer(text))
    for index, marker in enumerate(markers):
        lesson_id = int(marker.group(1))
        start = marker.start()
        end = markers[index + 1].start() if index + 1 < len(markers) else len(text)
        chunk = clean_review_chunk(text[start:end])
        if chunk:
            notes.setdefault(lesson_id, []).append(
                {
                    "title": "Ghi chú ngữ pháp từ Ôn tập cuối SGK",
                    "content": chunk,
                }
            )

    if 1 in pages:
        notes[1] = [
            {
                "title": "Ghi chú ngữ pháp từ Ôn tập cuối SGK",
                "content": pages[1],
            }
        ]
    if 2 in pages and 2 not in notes:
        notes[2] = [
            {
                "title": "Ghi chú ngữ pháp từ Ôn tập cuối SGK",
                "content": pages[2],
            }
        ]
    return notes


def main() -> None:
    base = load_base_data()
    lesson_sections = build_sections()
    review_notes = build_review_notes()

    lessons = base["lessons"]
    for lesson in lessons:
        lesson_id = lesson["id"]
        if lesson_id in lesson_sections:
            lesson["sections"] = lesson_sections[lesson_id]
        lesson["reviewNotes"] = review_notes.get(lesson_id, [])

    module_source = (
        "// This file is generated by scripts/generate_study_data.py\n"
        f"export const kanjiResources = {json.dumps(base['kanjiResources'], ensure_ascii=False, indent=2)};\n\n"
        f"export const lessons = {json.dumps(lessons, ensure_ascii=False, indent=2)};\n"
    )
    DATA_FILE.write_text(module_source, encoding="utf-8")
    print(f"Updated {DATA_FILE}")


if __name__ == "__main__":
    main()
