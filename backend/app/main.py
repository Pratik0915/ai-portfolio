from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.portfolio import router as portfolio_router
from app.api.chat import router as chat_router

# Create the FastAPI app FIRST
app = FastAPI(
    title="Pratik AI Portfolio API",
    version="1.0.0"
)

# Then add middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Then include routers
app.include_router(portfolio_router)
app.include_router(chat_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to Pratik's AI Portfolio API 🚀"
    }