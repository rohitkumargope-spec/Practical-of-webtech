function calculate() {
let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));
alert("Sum = " + (a + b));
}


function validateForm() {
let name = document.getElementById("name").value;
if (name === "") {
alert("Name required");
return false;
}
alert("Form submitted");
return true;
}