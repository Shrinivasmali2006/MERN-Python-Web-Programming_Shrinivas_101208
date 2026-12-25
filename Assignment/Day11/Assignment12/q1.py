
import time

def get_courses():
    print("Fetching courses...")
    time.sleep(3)

    return ["Python", "ReactJS", "MySQL"]


print("Application Started")

courses = get_courses()

print(courses)

print("Application Completed")
