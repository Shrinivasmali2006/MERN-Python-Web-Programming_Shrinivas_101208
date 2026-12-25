
from fastapi import FastAPI

app = FastAPI()

courses = [
    {"id": 1, "name": "Python", "duration": "1 Month"},
    {"id": 2, "name": "ReactJS", "duration": "1 Month"},
    {"id": 3, "name": "MySQL", "duration": "15 Days"},
    {"id": 4, "name": "FastAPI", "duration": "1 Month"},
    {"id": 5, "name": "MERN Stack", "duration": "3 Months"}
]

faculty = [
    {"id": 1, "name": "Amit", "subject": "Python"},
    {"id": 2, "name": "Rahul", "subject": "ReactJS"},
    {"id": 3, "name": "Sneha", "subject": "MySQL"}
]

schedules = [
    {"id": 1, "course": "Python", "time": "09:00 AM"},
    {"id": 2, "course": "ReactJS", "time": "11:00 AM"},
    {"id": 3, "course": "MySQL", "time": "02:00 PM"}
]


@app.get("/")
def get_message():
    return {"message": "Welcome to Sunbeam Course Management System"}


@app.get("/courses")
def get_courses():
    return courses


@app.get("/faculty")
def get_faculty():
    return faculty


@app.get("/schedules")
def get_schedules():
    return schedules


