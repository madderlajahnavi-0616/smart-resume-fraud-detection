from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base

class FeatureVector(Base):
    __tablename__ = "feature_vectors"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    num_skills = Column(Integer)
    experience_years = Column(Integer)
    buzzword_count = Column(Integer)
    project_count = Column(Integer)

    resume = relationship("Resume", back_populates="features")
