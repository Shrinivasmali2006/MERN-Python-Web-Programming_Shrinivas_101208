
from fastapi import FastAPI, Request
from pydantic import BaseModel
from database import get_connection
from dotenv import load_dotenv
import os
from utils import success, error
import uvicorn

load_dotenv()

app = FastAPI()

class User(BaseModel):
    name: str
    email: str
    role: str


@app.middleware("http")
async def database_middleware(request: Request, call_next):

    db = get_connection()
    print("Database connected")

    request.state.db = db

    try:
        response = await call_next(request)
        return response

    finally:
        db.close()
        print("Database connection returned to pool")


# GET ALL USERS
@app.get("/users")
def get_users(request: Request):

    db = request.state.db

    with db.cursor(dictionary=True) as cursor:

        sql = "SELECT id, name, email, role FROM users"
        cursor.execute(sql)

        users = cursor.fetchall()

        if users:
            return success(users)
        else:
            return error("Users not found")


#  GET USER BY ID
@app.get("/users/{id}")
def get_user_by_id(id: int, request: Request):

    db = request.state.db

    with db.cursor(dictionary=True) as cursor:

        sql = "SELECT id, name, email, role FROM users WHERE id = %s"
        cursor.execute(sql, (id,))

        user = cursor.fetchone()

        if user:
            return success(user)
        else:
            return error("User not found")


#  POST - CREATE NEW USER
@app.post("/users")
def create_user(user: User, request: Request):

    db = request.state.db

    with db.cursor() as cursor:

        sql = """
        INSERT INTO users (name, email, role)
        VALUES (%s, %s, %s)
        """

        values = (user.name, user.email, user.role)

        cursor.execute(sql, values)
        db.commit()

        return success("User created successfully")


# PUT - UPDATE USER
@app.put("/users/{id}")
def update_user(id: int, user: User, request: Request):

    db = request.state.db

    with db.cursor() as cursor:

    
        cursor.execute(
            "SELECT id FROM users WHERE id = %s",
            (id,)
        )

        existing_user = cursor.fetchone()

        if not existing_user:
            return error("User not found")

        sql = """
        UPDATE users
        SET name = %s, email = %s, role = %s
        WHERE id = %s
        """

        values = (user.name, user.email, user.role, id)

        cursor.execute(sql, values)
        db.commit()

        return success("User updated successfully")


# DELETE USER
@app.delete("/users/{id}")
def delete_user(id: int, request: Request):

    db = request.state.db

    with db.cursor() as cursor:

        cursor.execute(
            "SELECT id FROM users WHERE id = %s",
            (id,)
        )

        existing_user = cursor.fetchone()

        if not existing_user:
            return error("User not found")

        sql = "DELETE FROM users WHERE id = %s"

        cursor.execute(sql, (id,))
        db.commit()

        return success("User deleted successfully")


# Run Application
if __name__ == "__main__":

    uvicorn.run(
        "demo1:app",
        port=int(os.getenv("PORT", 5000)),
        reload=True
    )
