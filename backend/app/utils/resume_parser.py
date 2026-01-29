from pdfminer.high_level import extract_text
from docx import Document

def extract_resume_text(file_path: str) -> str:
    if file_path.endswith(".pdf"):
        return extract_text(file_path)

    if file_path.endswith(".docx"):
        doc = Document(file_path)
        return "\n".join([p.text for p in doc.paragraphs])

    return ""
