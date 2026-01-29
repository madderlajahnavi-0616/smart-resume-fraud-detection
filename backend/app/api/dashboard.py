from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.session import get_db
from app.models.resume import Resume
from app.models.fraud_result import FraudResult
from app.api.auth import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/summary")
def dashboard_summary(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """
    Dashboard summary for the current user
    """
    # Get all resumes for this user
    resume_ids = db.query(Resume.id).filter(Resume.user_id == user.id).all()
    resume_id_list = [r[0] for r in resume_ids]
    
    total_resumes = len(resume_id_list)
    
    if total_resumes == 0:
        return {
            "total_resumes": 0,
            "fake_resumes": 0,
            "genuine_resumes": 0,
            "review_needed": 0,
            "average_fraud_score": 0
        }

    # Get results for these resumes
    results = db.query(FraudResult).filter(FraudResult.resume_id.in_(resume_id_list)).all()
    
    fake_resumes = len([r for r in results if r.verdict == "High Risk"])
    review_needed = len([r for r in results if r.verdict == "Moderate Risk"])
    genuine_resumes = len([r for r in results if r.verdict == "Low Risk"])
    
    scores = [r.fraud_score for r in results if r.fraud_score is not None]
    average_fraud_score = sum(scores) / len(scores) if scores else 0

    return {
        "total_resumes": total_resumes,
        "fake_resumes": fake_resumes,
        "genuine_resumes": genuine_resumes,
        "review_needed": review_needed,
        "average_fraud_score": round(average_fraud_score, 1)
    }

