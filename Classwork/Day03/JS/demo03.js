function addNumbers(num1, num2) {
  console.log("Inside addNumbers(num1, num2)");
}

addNumbers(50, 100);
addNumbers(50, 100, 150);
addNumbers(50);
addNumbers();


function displayData(data) {
  console.log(`Data - ${data}, Type of Data - ${typeof data}`);
}

displayData(25);
displayData(45.67);
displayData("JavaScript");
displayData("Python", 50);
displayData();