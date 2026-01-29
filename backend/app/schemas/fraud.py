from pydantic import BaseModel
from typing import List

class FraudResultOut(BaseModel):
    resume_id: int
    fraud_score: int
    reasons: List[str]
