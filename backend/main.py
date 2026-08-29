from fastapi import FastAPI
from pydantic import BaseModel

app=FastAPI()

class tripRequest(BaseModel):
    from_location:str
    destination:str
    travelers:int
    budget:int
    stay:str
    transport:str
    interests:list[str]
    food:str
    trip_style:str

@app.get("/")
def home():
    return{"message":"AI Travel Planning Agent API is running!"}

@app.post("/plan-trip")
def plan_trip(trip: tripRequest):
    return{
        "message":"Trip request received successfully",
        "destination": trip.destination,
        "budget":trip.budget,
        "travelers":trip.travelers
    }