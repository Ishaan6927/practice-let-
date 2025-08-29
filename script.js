// Declare a variable using let and assign a favorite color
let favoriteColor = "blue";

// Save reference to the original color box
const originalBox = document.getElementById("originalColorBox");

// Display the original color
originalBox.style.backgroundColor = favoriteColor;
originalBox.textContent = favoriteColor;

// Change the value of the variable to a new color
favoriteColor = "green";

// Save reference to the new color box
const newBox = document.getElementById("newColorBox");

// Display the new color
newBox.style.backgroundColor = favoriteColor;
newBox.textContent = favoriteColor;

// Log both values to the console
console.log("Original favorite color:", originalBox.textContent);
console.log("New favorite color:", newBox.textContent);
