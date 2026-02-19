from utils.llm_client import llm
from services.vector_store import get_retriever
from langchain.chains import RetrievalQA

async def detect_research_gaps():
    """
    Identifies research gaps and missing opportunities.
    """

    retriever = get_retriever()

    if retriever is None:
        return "No documents available for gap detection."

    qa_chain = RetrievalQA.from_chain_type(
        llm=llm,
        retriever=retriever
    )

    query = """
Analyze the uploaded research papers and identify:

1. Common limitations
2. Missing dataset combinations
3. Underexplored research areas
4. Potential innovation opportunities

Provide bullet points.
"""

    result = qa_chain.run(query)
    return result
