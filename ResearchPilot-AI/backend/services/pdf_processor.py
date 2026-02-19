from pypdf import PdfReader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from config import settings


def process_pdf(file):
    reader = PdfReader(file.file)
    full_text = ""

    for page in reader.pages:
        text = page.extract_text()
        if text:
            full_text += text + "\n"

    if not full_text.strip():
        return []

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=settings.CHUNK_SIZE,
        chunk_overlap=settings.CHUNK_OVERLAP
    )

    chunks = splitter.split_text(full_text)

    return chunks
