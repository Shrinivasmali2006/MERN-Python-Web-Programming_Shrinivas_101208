
from fastapi import FastAPI
from pydantic import BaseModel
from database import get_connection

app = FastAPI()


class Course(BaseModel):
    course_name: str
    duration: str
    fees: float
    category: str
    status: str

def fetch_courses(query):

    db = get_connection()

    cursor = db.cursor(dictionary=True)

    cursor.execute(query)

    result = cursor.fetchall()

    cursor.close()
    db.close()

    return result


@app.get("/courses")
def get_courses():

    query = "SELECT * FROM courses"

    return fetch_courses(query)


@app.get("/active-courses")
def get_active_courses():

    query = "SELECT * FROM courses WHERE status='ACTIVE'"

    return fetch_courses(query)

@app.get("/inactive-courses")
def get_inactive_courses():

    query = "SELECT * FROM courses WHERE status='INACTIVE'"

    return fetch_courses(query)


@app.get("/internship-courses")
def get_internship_courses():

    query = "SELECT * FROM courses WHERE category='INTERNSHIP'"

    return fetch_courses(query)


@app.get("/affordable-courses")
def get_affordable_courses():

    query = "SELECT * FROM courses WHERE fees < 10000"

    return fetch_courses(query)


@app.get("/course-names")
def get_course_names():

    query = "SELECT course_name, duration FROM courses"

    return fetch_courses(query)

@app.get("/sorted-courses")
def get_sorted_courses():

    query = "SELECT * FROM courses ORDER BY fees ASC"

    return fetch_courses(query)
