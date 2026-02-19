from utils.llm_client import llm
from services.vector_store import get_retriever
from langchain.chains import RetrievalQA

async def analyze_papers():
    """
    Generates structured analysis of uploaded papers.
    """

    retriever = get_retriever()

    if retriever is None:
        return "No documents available for analysis."

    qa_chain = RetrievalQA.from_chain_type(
        llm=llm,
        retriever=retriever
    )

    query = """
Provide a structured research analysis of the uploaded papers including:
- Problem Statement
- Methodology Used
- Dataset Details
- Key Results
- Limitations
"""

    result = qa_chain.run(query)
    return result
