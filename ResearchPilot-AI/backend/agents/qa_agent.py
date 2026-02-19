from utils.llm_client import llm
from services.vector_store import get_retriever
from langchain.chains import RetrievalQA

async def answer_question(question: str):
    """
    Answers user queries based on uploaded research papers.
    """

    retriever = get_retriever()

    if retriever is None:
        return "No documents available to answer questions."

    qa_chain = RetrievalQA.from_chain_type(
        llm=llm,
        retriever=retriever
    )

    result = qa_chain.run(question)
    return result
