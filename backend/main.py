import os
import requests
from datetime import datetime
from typing import List, Optional
from urllib.parse import quote
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI()

# CORS settings
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Holiday(BaseModel):
    date: str  # YYYY-MM-DD
    name: str

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
CALENDAR_ID = "ko.south_korea#holiday@group.v.calendar.google.com"

@app.get("/")
def read_root():
    return {"Hello": "Calendar API"}

@app.get("/api/holidays", response_model=List[Holiday])
def get_holidays(year: int = Query(default=datetime.now().year)):
    if not GOOGLE_API_KEY:
        raise HTTPException(status_code=500, detail="Google API Key not configured")
    
    # Fetch from Google Calendar API
    encoded_calendar_id = quote(CALENDAR_ID)
    url = f"https://www.googleapis.com/calendar/v3/calendars/{encoded_calendar_id}/events"
    params = {
        "key": GOOGLE_API_KEY,
        "timeMin": f"{year}-01-01T00:00:00Z",
        "timeMax": f"{year}-12-31T23:59:59Z",
        "singleEvents": True,
        "orderBy": "startTime"
    }
    
    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        data = response.json()
        
        holidays = []
        for item in data.get("items", []):
            # Google Calendar API returns date in 'date' (YYYY-MM-DD) or 'dateTime' (ISO format)
            start = item.get("start", {})
            date_str = start.get("date") or start.get("dateTime", "")[:10]
            
            if date_str:
                holidays.append(Holiday(date=date_str, name=item.get("summary", "Holiday")))
                
        return holidays
        
    except requests.RequestException as e:
        print(f"Error fetching holidays: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch holidays from Google")
