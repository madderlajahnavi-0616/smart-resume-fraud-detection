from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base

class FraudResult(Base):
    __tablename__ = "fraud_results"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    fraud_score = Column(Integer)
    explanation = Column(String)  # This will store JSON string of reasons
    verdict = Column(String)

    resume = relationship("Resume", back_populates="results")
