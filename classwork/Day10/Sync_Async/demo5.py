from fastapi import FastAPI

import asyncio

app = FastAPI()

@app.get("/courses")
async def get_courses():
    print("Course request started")

    await asyncio.sleep(4)

    print("Course request completed")

    return{
        "courses": ["Java", "HTML", "CSS"]
    }