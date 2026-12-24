import asyncio

async def get_courses():

    print("Fetching courses...")

    await asyncio.sleep(2)

    return ["Java", "HTML", "CSS"]

async def main():

    print("Application started")

    courses = await get_courses()

    print(courses)

    print("Application completed")
    
asyncio.run(main())