function display(num1, num2) {
  console.log("Inside display(num1, num2) with 2 parameters");
}

function display(num1) {
  console.log("Inside display(num1) with 1 parameter");
}

// JavaScript does not support traditional function overloading

display(50);
display(100, 200);