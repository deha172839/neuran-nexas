from langchain_openai import ChatOpenAI
from config import settings


def get_llm(temperature: float = 0.3):
    if not settings.OPENAI_API_KEY:
        raise ValueError("OPENAI_API_KEY is not set")

    return ChatOpenAI(
        model="gpt-3.5-turbo",
        temperature=temperature,
        openai_api_key=settings.OPENAI_API_KEY
    )


# Default LLM instance
llm = get_llm()
