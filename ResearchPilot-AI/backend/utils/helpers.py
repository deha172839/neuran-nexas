import json
import re


def extract_json_from_text(text: str):
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if not match:
        return {}

    try:
        return json.loads(match.group())
    except Exception:
        return {}


def clean_llm_output(text: str):
    if not text:
        return ""

    text = text.strip()
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text


def truncate_text(text: str, max_length: int = 300):
    if not text:
        return ""

    if len(text) <= max_length:
        return text

    return text[:max_length] + "..."


def format_confidence(score: float):
    try:
        percentage = round(score * 100, 2)
        return f"{percentage}%"
    except Exception:
        return "N/A"


def safe_list(value):
    if isinstance(value, list):
        return value
    return []
