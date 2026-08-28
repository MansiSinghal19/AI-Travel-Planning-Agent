from fastapi import FastAPI

app=FastAPI()

@app.get("/")
def home():
    return{"message":"AI Travel Planning Agent API is running!"}