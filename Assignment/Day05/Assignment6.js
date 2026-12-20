
// ==========================================
// STUDENT MANAGEMENT SYSTEM
// ==========================================

const students = [
    { id: 1, name: "Rahul Patil", email: "rahul@gmail.com", course: "MERN Stack", marks: 85, city: "Pune", isActive: true },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com", course: "Java", marks: 92, city: "Mumbai", isActive: true },
    { id: 3, name: "Amit Deshmukh", email: "amit@gmail.com", course: "Python", marks: 68, city: "Pune", isActive: false },
    { id: 4, name: "Sneha Joshi", email: "sneha@gmail.com", course: "MERN Stack", marks: 75, city: "Nashik", isActive: true },
    { id: 5, name: "Rohan Shinde", email: "rohan@gmail.com", course: "Java", marks: 55, city: "Mumbai", isActive: true },
    { id: 6, name: "Neha Pawar", email: "neha@gmail.com", course: "Python", marks: 88, city: "Pune", isActive: true }
];


// Q1. DISPLAY ALL STUDENTS

console.log("===== Q1: ALL STUDENTS =====");

students.forEach((s) => {
    console.log(
        "ID:", s.id,
        "| Name:", s.name,
        "| Email:", s.email,
        "| Course:", s.course,
        "| Marks:", s.marks,
        "| City:", s.city,
        "| Active:", s.isActive
    );
});


// Q2. DISPLAY NAME, EMAIL AND COURSE USING map()

console.log("===== Q2: STUDENT DETAILS =====");

const studentDetails = students.map((s) => {
    return {
        name: s.name,
        email: s.email,
        course: s.course
    };
});

studentDetails.forEach((s) => {
    console.log("Name:", s.name, "| Email:", s.email, "| Course:", s.course);
});


// Q3. MERN STACK STUDENTS USING filter()

console.log("===== Q3: MERN STACK STUDENTS =====");

const mernStudents = students.filter((s) => {
    return s.course === "MERN Stack";
});

mernStudents.forEach((s) => {
    console.log(
        "ID:", s.id,
        "| Name:", s.name,
        "| Email:", s.email,
        "| Course:", s.course,
        "| Marks:", s.marks,
        "| City:", s.city,
        "| Active:", s.isActive
    );
});


// Q4. STUDENTS ABOVE 75 MARKS

console.log("===== Q4: STUDENTS ABOVE 75 MARKS =====");

const highMarks = students.filter((s) => {
    return s.marks > 75;
});

highMarks.forEach((s) => {
    console.log("Name:", s.name, "| Marks:", s.marks);
});


// Q5. FIND STUDENT WITH ID 3

console.log("===== Q5: FIND STUDENT BY ID =====");

const student = students.find((s) => {
    return s.id === 3;
});

if (student) {
    console.log(
        "ID:", student.id,
        "| Name:", student.name,
        "| Email:", student.email,
        "| Course:", student.course,
        "| Marks:", student.marks,
        "| City:", student.city,
        "| Active:", student.isActive
    );
}


// Q6. SORT STUDENTS BY MARKS DESCENDING

console.log("===== Q6: SORT BY MARKS =====");

const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

sortedStudents.forEach((s) => {
    console.log("Name:", s.name, "| Marks:", s.marks);
});


// Q7. DISPLAY NAMES IN UPPERCASE USING map()

console.log("===== Q7: UPPERCASE STUDENT NAMES =====");

const upperNames = students.map((s) => {
    return s.name.toUpperCase();
});

upperNames.forEach((name) => {
    console.log(name);
});
