from fastapi import APIRouter, HTTPException, Header, Depends
from pydantic import BaseModel
import uuid
import hashlib
from sqlalchemy.orm import Session
from jose import JWTError, jwt
from datetime import datetime, timedelta
from app.db.session import get_db
from app.models.user import User
from app.core.config import settings

router = APIRouter()

# ------------------------
# Simple Hashing (Stable)
# ------------------------
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


def verify_password(plain: str, hashed: str) -> bool:
    return hash_password(plain) == hashed


# ------------------------
# Models
# ------------------------
class RegisterUser(BaseModel):
    login_id: str
    password: str
    role: str


class LoginUser(BaseModel):
    login_id: str
    password: str


# ------------------------
# Register
# ------------------------
@router.post("/register")
def register(user: RegisterUser, db: Session = Depends(get_db)):
    # Check if user exists
    db_user = db.query(User).filter(User.login_id == user.login_id).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Login ID already exists")

    # Create new user
    new_user = User(
        login_id=user.login_id,
        password=hash_password(user.password),
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User registered successfully",
        "login_id": new_user.login_id,
        "role": new_user.role
    }


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt


# ------------------------
# Login
# ------------------------
@router.post("/login")
def login(user: LoginUser, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.login_id == user.login_id).first()

    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid login ID")

    if not verify_password(user.password, db_user.password):
        raise HTTPException(status_code=401, detail="Invalid password")

    # Create JWT Token
    access_token = create_access_token(data={"sub": db_user.login_id})

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "role": db_user.role,
        "login_id": db_user.login_id
    }


# ------------------------
# In-Memory Token Store
# ------------------------
tokens_db = {}


# ------------------------
# Current User Dependency
# ------------------------
def get_current_user(authorization: str = Header(None), db: Session = Depends(get_db)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Token missing")

    token = authorization.replace("Bearer ", "")
    
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        login_id: str = payload.get("sub")
        if login_id is None:
            raise HTTPException(status_code=401, detail="Invalid token payload")
    except JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")

    user = db.query(User).filter(User.login_id == login_id).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return user


@router.get("/me")
def me(user: User = Depends(get_current_user)):
    return {
        "login_id": user.login_id,
        "role": user.role
    }


