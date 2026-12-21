from fastapi import FastAPI
from pydantic import BaseModel
from utils import check_url
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://mohamed-mujahith-m.github.io",
        "http://127.0.0.1:5500",
        "http://localhost:5500",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

class URLRequest(BaseModel):
    url: str

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/check")
def detect_phishing(data: URLRequest):
    result = check_url(data.url)
    return result
