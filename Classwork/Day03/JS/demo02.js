let data;

// Template String
console.log(`Value of data - ${data}, Type of data - ${typeof data}`); // undefined

data = 50;
console.log(`Value of data - ${data}, Type of data - ${typeof data}`); // number

data = "JavaScript";
console.log(`Value of data - ${data}, Type of data - ${typeof data}`); // string

data = false;
console.log(`Value of data - ${data}, Type of data - ${typeof data}`); // boolean

data = null;
console.log(`Value of data - ${data}, Type of data - ${typeof data}`); // object

console.log(`Division Result - ${50 / 0}`); // Infinity

console.log(`Multiplication Result - ${20 * "JavaScript"}`); // NaN