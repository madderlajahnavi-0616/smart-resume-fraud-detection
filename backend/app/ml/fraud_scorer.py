def calculate_fraud_score(features):
    score = 0
    reasons = []

    if features["skill_count"] > 15:
        score += 25
        reasons.append("Too many skills for profile")

    if features["years_experience"] < 2 and features["skill_count"] > 10:
        score += 30
        reasons.append("Skills not matching experience")

    if features["buzzword_count"] > 3:
        score += 15
        reasons.append("Excessive buzzwords")

    if features["project_count"] < 2:
        score += 10
        reasons.append("Projects lack details")

    return score, reasons

