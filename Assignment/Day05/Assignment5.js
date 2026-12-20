
// ==========================================
// Q1. IDENTIFY DATA TYPES
// ==========================================

console.log("========== Q1: DATA TYPES ==========");

let numberValue = 100;
let stringValue = "JavaScript";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let objectValue = { name: "Rahul", age: 21 };
let arrayValue = [10, 20, 30];

console.log("Number:", numberValue, typeof numberValue);
console.log("String:", stringValue, typeof stringValue);
console.log("Boolean:", booleanValue, typeof booleanValue);
console.log("Undefined:", undefinedValue, typeof undefinedValue);
console.log("Null:", nullValue, typeof nullValue);
console.log("Object:", objectValue, typeof objectValue);
console.log("Array:", arrayValue, typeof arrayValue);


// ==========================================
// Q2. BASIC OPERATIONS
// ==========================================

console.log("========== Q2: OPERATIONS ==========");

let a = 20;
let b = 10;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);


// ==========================================
// Q3. STRING OPERATIONS
// ==========================================

console.log("========== Q3: STRING OPERATIONS ==========");

let fullName = "Rahul Patil";

console.log("Full Name:", fullName);
console.log("Length:", fullName.length);
console.log("Uppercase:", fullName.toUpperCase());
console.log("Lowercase:", fullName.toLowerCase());
console.log("First Character:", fullName[0]);


// ==========================================
// Q4. SIMPLE FUNCTION
// ==========================================

console.log("========== Q4: SIMPLE FUNCTION ==========");

function greet() {
    console.log("Hello, Welcome to JavaScript!");
}

greet();


// ==========================================
// Q5. FUNCTION WITH PARAMETERS
// ==========================================

console.log("========== Q5: FUNCTION WITH PARAMETERS ==========");

function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log("Addition Result:", result);


// ==========================================
// Q6. FUNCTION WITH RETURN VALUE
// ==========================================

console.log("========== Q6: EVEN OR ODD ==========");

function isEven(num) {
    if (num % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

console.log("Is 10 Even?", isEven(10));
console.log("Is 7 Even?", isEven(7));


// ==========================================
// Q7. ARROW FUNCTION
// ==========================================

console.log("========== Q7: ARROW FUNCTION ==========");

const square = (num) => {
    return num * num;
};

console.log("Square of 5:", square(5));


// ==========================================
// Q8. DEFAULT PARAMETERS
// ==========================================

console.log("========== Q8: DEFAULT PARAMETERS ==========");

function calculateArea(radius = 1) {
    return Math.PI * radius * radius;
}

console.log("Area with default radius:", calculateArea());
console.log("Area with radius 5:", calculateArea(5));
