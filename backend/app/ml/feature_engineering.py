import numpy as np

def build_feature_vector(entities: dict) -> np.ndarray:
    num_skills = len(entities["skills"])
    experience_years = entities["experience_years"]

    return np.array([
        num_skills,
        experience_years
    ])
