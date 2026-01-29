from pydantic import BaseModel

class ResumeOut(BaseModel):
    id: int
    filename: str
    user_id: int

    class Config:
        from_attributes = True
