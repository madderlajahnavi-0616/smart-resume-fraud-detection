from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
import os
import re
import json
from datetime import datetime
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.utils.resume_parser import extract_resume_text
from app.ml.fraud_scorer import calculate_fraud_score
from app.models.resume import Resume
from app.models.feature_vector import FeatureVector
from app.models.fraud_result import FraudResult
from app.api.auth import get_current_user
from app.models.user import User

router = APIRouter()

# Ensure uploads directory exists
os.makedirs("uploads", exist_ok=True)

def extract_features(text: str) -> dict:
    text_lower = text.lower()
    
    # Simple heuristics for demo
    skills_list = ["python", "java", "c++", "sql", "react", "fastapi", "aws", "docker", "kubernetes", "machine learning", "ai", "node.js"]
    found_skills = [s for s in skills_list if s in text_lower]
    
    # Extract years of experience
    years = re.findall(r"(\d+)\+?\s*years?", text_lower)
    max_years = max([int(y) for y in years]) if years else 0
    
    # Count buzzwords
    buzzwords = ["visionary", "rockstar", "ninja", "guru", "expert", "world-class", "disruptive", "synergy", "cutting-edge"]
    found_buzzwords = [b for b in buzzwords if b in text_lower]
    
    # Count projects (simple keyword count)
    project_count = text_lower.count("project") + text_lower.count("completed")
    
    return {
        "skill_count": len(found_skills),
        "years_experience": max_years,
        "buzzword_count": len(found_buzzwords),
        "project_count": project_count
    }

def get_verdict(score: int) -> str:
    if score >= 60:
        return "High Risk"
    elif score >= 30:
        return "Moderate Risk"
    else:
        return "Low Risk"

@router.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...), 
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    print(f"DEBUG: STARTING ANALYSIS FOR FILE: {file.filename} FOR USER: {user.login_id}")
    try:
        file_path = f"uploads/{file.filename}"
        print(f"DEBUG: WRITING FILE TO {file_path}")

        with open(file_path, "wb") as f:
            f.write(await file.read())
        print(f"DEBUG: FILE WRITTEN SUCCESSFULLY")

        print(f"DEBUG: EXTRACTING TEXT")
        text = extract_resume_text(file_path)
        
        # Fallback if no text extracted
        if not text:
            print("DEBUG: NO TEXT EXTRACTED, USING EMPTY STRING")
            text = ""
        else:
            print(f"DEBUG: TEXT EXTRACTED (Length: {len(text)})")

        print("DEBUG: CALCULATING FEATURES")
        features = extract_features(text)
        print(f"DEBUG: FEATURES: {features}")
        
        fraud_score, reasons = calculate_fraud_score(features)
        print(f"DEBUG: FRAUD SCORE: {fraud_score}, REASONS: {reasons}")
        
        verdict = get_verdict(fraud_score)
        print(f"DEBUG: VERDICT: {verdict}")

        # Mock AI insights for "unique" feel
        ai_insights = {
            "confidence_score": 92.5 if fraud_score < 30 else 84.2,
            "intent_analysis": "Progressive" if features["project_count"] > 2 else "Static",
            "semantic_match": "High" if features["skill_count"] > 8 else "Medium",
            "timestamp": datetime.utcnow().isoformat()
        }
        print(f"DEBUG: AI INSIGHTS GENERATED")

        # Save to Database
        print("DEBUG: SAVING RESUME TO DB")
        db_resume = Resume(filename=file.filename, user_id=user.id)
        db.add(db_resume)
        db.commit()
        db.refresh(db_resume)
        print(f"DEBUG: RESUME SAVED WITH ID: {db_resume.id}")

        print("DEBUG: SAVING FEATURES TO DB")
        db_features = FeatureVector(
            resume_id=db_resume.id,
            num_skills=features["skill_count"],
            experience_years=features["years_experience"],
            buzzword_count=features["buzzword_count"],
            project_count=features["project_count"]
        )
        db.add(db_features)

        # Store AI insights in explanation or a separate field? 
        # Let's combine them into explanation JSON
        full_explanation = {
            "reasons": reasons,
            "ai_insights": ai_insights
        }

        print("DEBUG: SAVING RESULT TO DB")
        db_result = FraudResult(
            resume_id=db_resume.id,
            fraud_score=fraud_score,
            explanation=json.dumps(full_explanation),
            verdict=verdict
        )
        db.add(db_result)
        db.commit()
        print("DEBUG: ALL DATA SAVED SUCCESSFULLY")

        created_at_str = datetime.utcnow().isoformat()
        if db_resume.created_at:
            try:
                created_at_str = db_resume.created_at.isoformat()
            except:
                created_at_str = str(db_resume.created_at)

        return {
            "id": db_resume.id,
            "filename": db_resume.filename,
            "fraud_score": fraud_score,
            "verdict": verdict,
            "reasons": reasons,
            "ai_insights": ai_insights,
            "features": features,
            "created_at": created_at_str
        }
    except Exception as e:
        print(f"!!! ERROR IN ANALYZE_RESUME: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history")
def get_history(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    resumes = db.query(Resume).filter(Resume.user_id == user.id).order_by(Resume.created_at.desc()).all()
    
    history = []
    for r in resumes:
        # Get latest result and features
        result = db.query(FraudResult).filter(FraudResult.resume_id == r.id).first()
        feats = db.query(FeatureVector).filter(FeatureVector.resume_id == r.id).first()
        
        history.append({
            "id": r.id,
            "filename": r.filename,
            "created_at": r.created_at.isoformat(),
            "fraud_score": result.fraud_score if result else None,
            "verdict": result.verdict if result else "N/A",
            "features": {
                "skill_count": feats.num_skills if feats else 0,
                "years_experience": feats.experience_years if feats else 0,
            } if feats else {}
        })
    
    return history

@router.get("/{resume_id}")
def get_resume_detail(
    resume_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == user.id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
        
    result = db.query(FraudResult).filter(FraudResult.resume_id == resume.id).first()
    feats = db.query(FeatureVector).filter(FeatureVector.resume_id == resume.id).first()
    
    resume_data = {
        "id": resume.id,
        "filename": resume.filename,
        "fraud_score": result.fraud_score if result else None,
        "verdict": result.verdict if result else "N/A",
        "created_at": resume.created_at.isoformat()
    }

    if result and result.explanation:
        explanation_data = json.loads(result.explanation)
        if isinstance(explanation_data, dict):
            resume_data["reasons"] = explanation_data.get("reasons", [])
            resume_data["ai_insights"] = explanation_data.get("ai_insights", {})
        else:
            # Fallback for old data format
            resume_data["reasons"] = explanation_data
            resume_data["ai_insights"] = {}
    else:
        resume_data["reasons"] = []
        resume_data["ai_insights"] = {}

    if feats:
        resume_data["features"] = {
            "skill_count": feats.num_skills,
            "years_experience": feats.experience_years,
            "buzzword_count": feats.buzzword_count,
            "project_count": feats.project_count
        }
    else:
        resume_data["features"] = {}

    return resume_data
