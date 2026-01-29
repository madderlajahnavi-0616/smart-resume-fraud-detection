import os
from sqlalchemy.orm import Session
from app.models.resume import Resume

UPLOAD_DIR = "data/raw_resumes"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def save_resume(db: Session, file, user_id: int) -> Resume:
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as f:
        f.write(file.file.read())

    resume = Resume(
        filename=file.filename,
        user_id=user_id
    )

    db.add(resume)
    db.commit()
    db.refresh(resume)
    return resume
