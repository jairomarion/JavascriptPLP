// ===================
// Part 1: Variables & Conditionals
// ===================

// Example variables
let userName = "John";
let userAge = 20;

// Conditional example
if (userAge >= 18) {
    console.log(userName + " is an adult.");
} else {
    console.log(userName + " is a minor.");
}

// ===================
// Part 2: Functions
// ===================

// Function to greet a user
function greetUser(name) {
    console.log("Hello, " + name + "!");
}

// Function to add two numbers
function addNumbers(a, b) {
    return a + b;
}

// Call the functions
greetUser(userName);
console.log("2 + 3 = " + addNumbers(2, 3));

// ===================
// Part 3: Loops
// ===================

// For loop example
for (let i = 1; i <= 3; i++) {
    console.log("For loop count:", i);
}

// While loop example
let count = 0;
while (count < 3) {
    console.log("While loop count:", count);
    count++;
}

// ===================
// Part 4: DOM Manipulation
// ===================

// Select elements
let title = document.getElementById("main-title");
let description = document.getElementById("description");
let changeTextBtn = document.getElementById("changeTextBtn");
let toggleColorBtn = document.getElementById("toggleColorBtn");
let addItemBtn = document.getElementById("addItemBtn");
let itemList = document.getElementById("itemList");

// 1. Change text content on click
changeTextBtn.addEventListener("click", function() {
    description.textContent = "The text has been changed!";
});

// 2. Toggle background color
toggleColorBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

// 3. Add a new list item
addItemBtn.addEventListener("click", function() {
    let newItem = document.createElement("li");
    newItem.textContent = "New Item " + (itemList.children.length + 1);
    itemList.appendChild(newItem);
});
