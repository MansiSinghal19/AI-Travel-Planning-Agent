import math
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Literal
from datetime import date
from weather import get_weather
import json

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

#load destination data from our local JSON file
with open("data/destinations.json","r")as file:
    destination_data =json.load(file)

with open("data/routes.json", "r") as file:
    route_data = json.load(file)

class TripRequest(BaseModel):
    from_location: str
    destination: str
    travelers: int = Field(ge=1, le=20)
    days: int = Field(ge=1, le=30)
    travel_date: date
    budget: int = Field(gt=0)
    stay: Literal["budget", "standard", "comfortable"]
    transport: Literal["train", "bus", "flight"]
    interests: list[str]
    food: Literal["vegetarian", "non-vegetarian", "vegan"]
    trip_style: str

class TripPlan(BaseModel):
    plan_name:str
    destination:str
    estimated_budget:int
    stay:str
    transport:str
    activities:list[str]
    food:str

class TripResponse(BaseModel):
    budget_status:str
    minimum_budget:int
    budget_message:str
    plans:list[TripPlan]
    weather: list[dict] = []

def analyze_budget(budget:int):
    minimum_budget = 12000

    if budget<minimum_budget:
        return {
            "status":"insufficient",
            "minimum_budget":minimum_budget,
            "message":"your budget is below the minimum estimated budget."
        }

    elif budget<20000:
        return{
            "status":"budget",
            "minimum_budget":minimum_budget,
            "message":"Budget plan is possible."
        }

    elif budget<30000:
        return {
            "status":"comfort",
            "minimum_budget":minimum_budget,
            "message":"comfort plan is possible."
        }
    else:
        return{
            "status":"premium",
            "minimum_budget":minimum_budget,
            "message":"premium plan is possible."
        }
def get_travel_cost(from_location: str, destination: str, transport: str, travelers: int):
    for start, places in route_data.items():
        if start.lower() == from_location.strip().lower():
            for city, fares in places.items():
                if city.lower() == destination.strip().lower():
                    if transport in fares:
                        return fares[transport] * 2 * travelers
    return None

def calculate_real_trip_cost(
    destination_info: dict,
    travelers: int,
    days: int,
    stay_type: str,
    interests: list[str]
):
    # Calculate accommodation cost
    rooms = math.ceil(travelers / 2)
    stay_cost = destination_info["stay"][f"{stay_type}_per_night"] * (days - 1) * rooms

    # Calculate food cost
    food_cost = (
        destination_info["food_per_person_per_day"]
        * travelers
        * days
    )

    # Calculate local transportation cost
    local_transport_cost = (
        destination_info["local_transport_per_person_per_day"]
        * travelers
        * days
    )

    # Calculate activities based on user's interests
    activity_cost = 0

    for activity in destination_info["activities"]:
        if activity["category"] in interests:
            activity_cost += activity["estimated_cost"] * travelers

    # Calculate total estimated trip cost
    total_cost = (
        stay_cost
        + food_cost
        + local_transport_cost
        + activity_cost
    )

    return int(total_cost)

def calculate_plan_budget(budget: int, plan_type: str, transport_level: str,food_level:str):
    if plan_type == "budget":
        base_cost = budget * 0.70

    elif plan_type == "standard":
        base_cost = budget * 0.85

    else:
        base_cost = budget

    if transport_level == "fast":
        base_cost += budget * 0.05

    elif transport_level == "economical":
        base_cost -= budget * 0.05

    if food_level == "special":
        base_cost +=budget *0.05    

    return min(int(base_cost),budget)

def get_transport_level(transport:str):
    if transport == "flight":
        return "fast"

    elif transport == "train":
        return "balanced"

    elif transport == "bus":
        return "economical"

    else:
        return "flexible"  
      
def get_food_level(food: str):
    if food == "vegan":
        return "special"
    elif food in ["vegetarian", "non-vegetarian"]:
        return "standard"
    else:
        return "flexible"
    
    # find a destination in our travel data
def get_destination_data(destination: str):
    for city, info in destination_data.items():
        if city.lower() == destination.strip().lower():
            return info
    return None

@app.get("/")
def home():
    return{"message":"AI Travel Planning Agent API is running!"}

# Temporary endpoint to test destination data
@app.get("/destination/{destination}")
def get_destination(destination: str):
    destination_info = get_destination_data(destination)

    if destination_info is None:
        return {"message": "Destination not found"}

    return destination_info

@app.post("/plan-trip", response_model=TripResponse)
def plan_trip(trip: TripRequest):
    budget_analysis = analyze_budget(trip.budget)

    destination_info = get_destination_data(trip.destination)
    if destination_info is None:
        raise HTTPException(status_code=404, detail="Destination not found")

    
    if budget_analysis["status"]== "insufficient":
        return TripResponse(
            budget_status=budget_analysis["status"],
            minimum_budget=budget_analysis["minimum_budget"],
            budget_message=budget_analysis["message"],
            plans=[]
        )

    travel_cost = get_travel_cost(trip.from_location, trip.destination, trip.transport, trip.travelers)

    if travel_cost is None:
        raise HTTPException(status_code=404, detail="No fare data for this route and transport")

    tiers = [
        ("Budget Explorer", "budget"),
        ("Balanced Explorer", "standard"),
        ("Comfort Explorer", "comfortable"),
    ]

    plans = []

    for plan_name, stay_type in tiers:
        trip_cost = calculate_real_trip_cost(destination_info, trip.travelers, trip.days, stay_type, trip.interests)

        plans.append(TripPlan(
            plan_name=plan_name,
            destination=trip.destination,
            estimated_budget=trip_cost + travel_cost,
            stay=stay_type,
            transport=trip.transport,
            activities=trip.interests,
            food=trip.food,
        ))

    return TripResponse(
        budget_status=budget_analysis["status"],
        minimum_budget=budget_analysis["minimum_budget"],
        budget_message=budget_analysis["message"],
               plans=plans,
        weather=get_weather(trip.destination, trip.travel_date, trip.days)
    ) 