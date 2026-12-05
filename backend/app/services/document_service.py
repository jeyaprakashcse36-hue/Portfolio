
from pathlib import Path
from pypdf import PdfReader


DOCUMENTS_DIR = Path(__file__).resolve().parents[2] / "documents"


def extract_pdf_text(filename: str) -> str:
    file_path = DOCUMENTS_DIR / filename

    if not file_path.exists():
        raise FileNotFoundError(f"Document not found: {filename}")

    reader = PdfReader(str(file_path))

    pages = []

    for page_number, page in enumerate(reader.pages, start=1):
        text = page.extract_text() or ""

        if text.strip():
            pages.append(
                f"[Page {page_number}]\n{text.strip()}"
            )

    extracted_text = "\n\n".join(pages)

    if not extracted_text.strip():
        raise ValueError("No readable text found in the PDF.")

    return extracted_text