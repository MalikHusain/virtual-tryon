import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from routers import tryon, garments
from models.schemas import HealthResponse

#  Ensure directories exist 
Path(os.getenv("UPLOAD_DIR",  "./uploads")).mkdir(parents=True, exist_ok=True)
Path(os.getenv("RESULTS_DIR", "./results")).mkdir(parents=True, exist_ok=True)

#  App 
app = FastAPI(
    title="FitAI Virtual Try-On API",
    description="AI-powered virtual try-on using Replicate (free tier)",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

#  CORS — allow React dev server 
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://virtual-tryon.vercel.app",
        "https://fitai-backend-wri8.onrender.com",
        os.getenv("FRONTEND_URL", ""),
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# - Routers 
app.include_router(tryon.router)
app.include_router(garments.router)

# ─ Health 
@app.get("/api/health", response_model=HealthResponse, tags=["health"])
async def health():
    token = os.getenv("REPLICATE_API_TOKEN", "")
    return HealthResponse(
        status="ok",
        version="1.0.0",
        replicate_configured=bool(token and token != "your_replicate_token_here"),
    )


@app.get("/", tags=["root"])
async def root():
    return {
        "message": "FitAI Virtual Try-On API",
        "docs":    "/docs",
        "health":  "/api/health",
    }