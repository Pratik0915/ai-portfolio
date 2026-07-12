import json
from pathlib import Path
from fastapi import APIRouter

router = APIRouter()

DATA_FILE = Path(__file__).parent.parent / "data" / "portfolio.json"


@router.get("/portfolio")
def get_portfolio():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)

    return data