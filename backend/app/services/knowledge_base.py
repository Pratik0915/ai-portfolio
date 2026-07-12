from pathlib import Path

BASE = Path(__file__).parent.parent / "data"

resume = (BASE / "resume.txt").read_text(encoding="utf-8")
portfolio = (BASE / "portfolio.json").read_text(encoding="utf-8")


def search_local(question: str):

    q = question.lower()

    if "finance" in q:
        return "AI Personal Finance Assistant is an AI-powered finance application built using React, FastAPI, Groq and TypeScript."

    if "attendance" in q:
        return "Face Recognition Attendance System uses Python and OpenCV to automatically recognize faces and mark attendance."

    if "jarvis" in q:
        return "Jarvis AI Assistant is a desktop assistant capable of speech recognition and automation."

    if "skill" in q:
        return portfolio

    if "education" in q:
        return resume

    return None