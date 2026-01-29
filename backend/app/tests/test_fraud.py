from app.ml.fraud_scorer import calculate_fraud_score

def test_high_fraud_score():
    anomaly_flag = -1
    features = [8, 0]  # many skills, no experience

    score = calculate_fraud_score(anomaly_flag, features)
    assert score >= 60
