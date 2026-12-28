from fastapi import FastAPI
from pydantic import BaseModel
from database import get_connection

app = FastAPI()

class User(BaseModel):
    name: str
    email: str
    role: str

@app.get("/users")
def get_users():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("select id, name, email, role from users")
    users = cursor.fetchall()

    cursor.close()
    db.close()

    return users

@app.get("/admins")
def get_admins():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("select id, name, email, role from users where role = 'ADMIN'")
    admins = cursor.fetchall()

    cursor.close()
    db.close()

    return admins

@app.get("/staff")
def get_staff():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("select id, name, email, role from users where role = 'STAFF'")
    staff = cursor.fetchall()

    cursor.close()
    db.close()

    return staff

@app.get("/students")
def get_students():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("select id, name, email, role from users where role = 'STUDENT'")
    students = cursor.fetchall()

    cursor.close()
    db.close()

    return students
