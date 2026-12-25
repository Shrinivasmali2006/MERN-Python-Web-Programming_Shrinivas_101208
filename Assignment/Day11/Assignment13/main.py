
from fastapi import FastAPI
from pydantic import BaseModel
from database import get_connection

app = FastAPI()


class User(BaseModel):
    name: str
    email: str
    role: str


# Get All Users
@app.get("/users")
def get_users():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT id, name, email, role FROM users")
    users = cursor.fetchall()

    cursor.close()
    db.close()

    return users


# Get Admin Users
@app.get("/admin")
def get_admin():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT id, name, email, role FROM users WHERE role = %s",
        ("ADMIN",)
    )
    admins = cursor.fetchall()

    cursor.close()
    db.close()

    return admins


# Get Staff Users
@app.get("/staff")
def get_staff():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT id, name, email, role FROM users WHERE role = %s",
        ("STAFF",)
    )
    staff = cursor.fetchall()

    cursor.close()
    db.close()

    return staff


# Get Student Users
@app.get("/student")
def get_students():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT id, name, email, role FROM users WHERE role = %s",
        ("STUDENT",)
    )
    students = cursor.fetchall()

    cursor.close()
    db.close()

    return students
