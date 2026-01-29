import re

SKILLS = [
    "python", "machine learning", "deep learning",
    "fastapi", "react", "sql", "nlp"
]

def extract_entities(text: str) -> dict:
    text_lower = text.lower()

    skills_found = [skill for skill in SKILLS if skill in text_lower]

    years = re.findall(r"(\d+)\+?\s+years", text_lower)

    return {
        "skills": list(set(skills_found)),
        "experience_years": max(map(int, years)) if years else 0
    }
