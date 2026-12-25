import asyncio
import time

async def get_courses():
    await asyncio.sleep(3)
    return ["Python", "ReactJS", "MySQL"]

async def get_faculty():
    await asyncio.sleep(2)
    return ["Amit", "Rahul", "Sneha"]

async def get_schedules():
    await asyncio.sleep(4)
    return ["09:00 AM", "11:00 AM", "02:00 PM"]

# one by one
async def sequential():
    start = time.time()

    courses = await get_courses()
    faculty = await get_faculty()
    schedules = await get_schedules()

    end = time.time()

    print(courses)
    print(faculty)
    print(schedules)
    print(f"Sequential time = {end - start:.2f} seconds")

# all together
async def concurrent():
    start = time.time()

    task1 = asyncio.create_task(get_courses())
    task2 = asyncio.create_task(get_faculty())
    task3 = asyncio.create_task(get_schedules())

    courses = await task1
    faculty = await task2
    schedules = await task3

    end = time.time()

    print(courses)
    print(faculty)
    print(schedules)
    print(f"Concurrent time = {end - start:.2f} seconds")

async def main():
    await sequential()
    await concurrent()

asyncio.run(main())
