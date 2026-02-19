import os
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain.schema import Document
from config import settings

os.makedirs(settings.VECTOR_STORE_PATH, exist_ok=True)

embeddings = OpenAIEmbeddings(openai_api_key=settings.OPENAI_API_KEY)


def get_workspace_path(workspace_id: int):
    return os.path.join(settings.VECTOR_STORE_PATH, f"workspace_{workspace_id}")


def add_documents(workspace_id: int, texts: list[str]):
    documents = [Document(page_content=text) for text in texts]
    path = get_workspace_path(workspace_id)

    if os.path.exists(path):
        vector_store = FAISS.load_local(path, embeddings, allow_dangerous_deserialization=True)
        vector_store.add_documents(documents)
    else:
        vector_store = FAISS.from_documents(documents, embeddings)

    vector_store.save_local(path)


def get_retriever(workspace_id: int):
    path = get_workspace_path(workspace_id)

    if not os.path.exists(path):
        return None

    vector_store = FAISS.load_local(path, embeddings, allow_dangerous_deserialization=True)
    return vector_store.as_retriever()
