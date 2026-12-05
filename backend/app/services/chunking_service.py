
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document


def split_document(
    text: str,
    source: str,
    chunk_size: int = 800,
    chunk_overlap: int = 50,
) -> list[Document]:

    if not text.strip():
        raise ValueError("Document text cannot be empty.")

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        separators=["\n\n", "\n", ". ", " ", ""],
        length_function=len,
    )

    document = Document(
        page_content=text,
        metadata={"source": source},
    )

    chunks = splitter.split_documents([document])

    for index, chunk in enumerate(chunks):
        chunk.metadata["chunk_id"] = index

    return chunks
