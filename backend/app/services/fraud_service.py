from sqlalchemy.orm import Session
from app.ml.resume_parser import parse_resume
from app.ml.nlp_extractor import extract_entities
from app.ml.feature_engineering import build_feature_vector
from app.ml.anomaly_model import predict_anomaly
from app.ml.fraud_scorer import calculate_fraud_score
from app.ml.explainability import generate_explanation
from app.models.fraud_result import FraudResult

def analyze_resume(db: Session, resume_id: int, file_path: str):
    # 1. Parse resume
    text = parse_resume(file_path)

    # 2. NLP extraction
    entities = extract_entities(text)

    # 3. Feature engineering
    features = build_feature_vector(entities).reshape(1, -1)

    # 4. Anomaly detection
    anomaly_flag = predict_anomaly(features)

    # 5. Fraud scoring
    fraud_score = calculate_fraud_score(anomaly_flag, features[0])

    # 6. Explainability
    reasons = generate_explanation(fraud_score, entities)

    # 7. Save result
    fraud_result = FraudResult(
        resume_id=resume_id,
        fraud_score=fraud_score,
        explanation=", ".join(reasons)
    )

    db.add(fraud_result)
    db.commit()
    db.refresh(fraud_result)

    return {
        "resume_id": resume_id,
        "fraud_score": fraud_score,
        "reasons": reasons
    }
