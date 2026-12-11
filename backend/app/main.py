import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import image_router, pdf_router, stats_router


load_dotenv()

app = FastAPI(title="QuickFile Tools API", version="1.0.0")


raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")
print(f"ALLOWED_ORIGINS: {raw_origins}")
origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {
        "status": "running",
        "env": os.getenv("APP_ENV", "development"),
        "message": "QuickFile API is live!"
    }

app.include_router(image_router.router, prefix="/api/v1/image", tags=["Image Tools"])
app.include_router(pdf_router.router, prefix="/api/v1/pdf", tags=["PDF Tools"])
app.include_router(stats_router.router, prefix="/api/v1/stats", tags=["Stats"])