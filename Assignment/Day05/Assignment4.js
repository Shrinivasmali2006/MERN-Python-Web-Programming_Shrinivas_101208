
console.log("========== QUESTION 1 ==========");
console.log("Student Object and JSON Handling");

// Create student object
let student = {
    studentId: 101,
    fullName: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "Java",
    marks: [75, 80, 90, 85]
};

// Convert object into JSON string
let jsonData = JSON.stringify(student);

console.log("JSON String:");
console.log(jsonData);

// Convert JSON string into object
let newStudent = JSON.parse(jsonData);

console.log("JavaScript Object:");
console.log(newStudent);


// =================================
console.log("\n========== QUESTION 2 ==========");
console.log("Student List Using Arrays");

// Create student array
let students = ["Rahul", "Amit", "Sneha", "Priya"];

// Print original list
console.log("Original Students:");
console.log(students);

// Add new student
students.push("Rohit");

console.log("After Adding Student:");
console.log(students);

// Remove first student
students.shift();

console.log("After Removing First Student:");
console.log(students);

// Count total students
console.log("Total Students:", students.length);

// Display last student
console.log("Last Student:", students[students.length - 1]);


// =================================
console.log("\n========== QUESTION 3 ==========");
console.log("Marks Processing Using Array Methods");

let marks = [35, 67, 82, 49, 90, 58];

// 1. Filter passed students
let passedStudents = marks.filter(function(m) {
    return m >= 50;
});

console.log("Passed Students Marks:");
console.log(passedStudents);

// 2. Convert marks into percentage
let percentage = marks.map(function(m) {
    return m + "%";
});

console.log("Percentage Marks:");
console.log(percentage);

// 3. Check whether any student scored above 85
let result = marks.some(function(m) {
    return m > 85;
});

console.log("Any student scored above 85:");
console.log(result);

console.log("\n========== ASSIGNMENT COMPLETED ==========");
