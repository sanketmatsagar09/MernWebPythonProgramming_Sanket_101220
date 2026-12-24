from fastapi import FastAPI

app = FastAPI();

courses = [
    {"id": 1, "name": "Java"},
    {"id": 2, "name": "HTML"},
    {"id": 3, "name": "CSS"}
]

@app.get("/")
def home():
    return {"message": "Welcome To My Course App"}

@app.get("/courses")
def get_courses():
    return courses