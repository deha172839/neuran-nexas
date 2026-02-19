from utils.llm_client import llm
from langchain.prompts import PromptTemplate

async def create_research_plan(goal: str):
    """
    Generates a structured research plan
    based on user's goal.
    """

    prompt = PromptTemplate(
        input_variables=["goal"],
        template="""
You are an AI research planner.

User goal:
{goal}

Create a structured research workflow plan including:
1. Key focus areas
2. Data requirements
3. Analysis strategy
4. Expected outcomes

Keep it structured and professional.
"""
    )

    formatted_prompt = prompt.format(goal=goal)
    response = llm.invoke(formatted_prompt)

    return response.content
