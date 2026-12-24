from fastapi import FastAPI

import time

app = FastAPI()

@app.get("/courses")
def get_courses():
    print("Course request started")

    time.sleep(2)

    print("Course request completed")

    return{
        "courses": ["Java", "HTML", "CSS"]
    }
