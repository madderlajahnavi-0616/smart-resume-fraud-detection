def generate_explanation(score: int, entities: dict) -> list:
    reasons = []

    if score > 50:
        reasons.append("Resume shows unusual skill-experience pattern")

    if entities["experience_years"] < 1 and len(entities["skills"]) > 5:
        reasons.append("Too many skills for low experience")

    return reasons
