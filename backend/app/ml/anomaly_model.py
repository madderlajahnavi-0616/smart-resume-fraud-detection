from sklearn.ensemble import IsolationForest
import numpy as np

model = IsolationForest(contamination=0.1, random_state=42)

def train_model(X: np.ndarray):
    model.fit(X)

def predict_anomaly(X: np.ndarray) -> int:
    return model.predict(X)[0]   # -1 = anomaly, 1 = normal
