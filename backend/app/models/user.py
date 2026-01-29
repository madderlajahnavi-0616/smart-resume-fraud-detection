from sqlalchemy import Column, Integer, String
from app.db.base import Base

class User(Base):
    __tablename__ = "users"


    id = Column(Integer, primary_key=True, index=True)
    login_id = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String, default="user")
