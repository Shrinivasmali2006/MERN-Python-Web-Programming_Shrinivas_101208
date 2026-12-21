
// Q3: Select main heading using getElementById()

let heading = document.getElementById("mainHeading");

console.log("Q3: Main Heading");
console.log(heading);


// Q4: Select all course rows using getElementsByClassName()

let courseRows = document.getElementsByClassName("course");

console.log("Q4: All Course Rows");
console.log(courseRows);


// Q5: Select all table rows using getElementsByTagName()

let allRows = document.getElementsByTagName("tr");

console.log("Q5: All Table Rows");
console.log(allRows);


// Q6: Select main heading using querySelector()

let headingUsingQuery = document.querySelector("#mainHeading");

console.log("Q6: Main Heading");
console.log(headingUsingQuery);


// Select first course row using class name

let firstCourse = document.querySelector(".course");

console.log("Q6: First Course Row");
console.log(firstCourse);


// Select course table using tag name

let courseTable = document.querySelector("table");

console.log("Q6: Course Table");
console.log(courseTable);


// Q7: Change main heading using innerText

heading.innerText = "Sunbeam Academic Management System";


// Q8: Modify subheading using innerHTML

let subHeading = document.getElementById("subHeading");

subHeading.innerHTML =
    "<b>Available Courses at Sunbeam Infotech</b>";
