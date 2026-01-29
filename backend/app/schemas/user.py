from pydantic import BaseModel, EmailStr

# Request: User registration
class UserCreate(BaseModel):
    email: EmailStr
    password: str

# Response: User info
class UserOut(BaseModel):
    id: int
    email: EmailStr

    class Config:
        from_attributes = True
