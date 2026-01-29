from fastapi import FastAPI
from app.core.config import settings
from app.api import auth, resume, dashboard

app = FastAPI(
    title="Smart Resume Fraud Detection API",
    version="1.0.0"
)

# Initialize DB
from app.db.init_db import init_db
init_db()

# Add CORS Middleware
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Routers
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(resume.router, prefix="/resume", tags=["Resume"])
app.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])

@app.get("/")
def health_check():
    return {
        "status": "OK",
        "service": "Resume Fraud Detection System"
    }
