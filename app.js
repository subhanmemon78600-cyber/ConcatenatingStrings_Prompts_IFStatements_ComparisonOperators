var userName = prompt("Enter your name:");
alert("Hello, " + userName + "! Welcome to our website.");

 var city = prompt("Enter your city name:");

    // Check condition
    if (city === "karachi") {
        document.write("Welcome to city of lights");
    } else {
        document.write("Welcome to " + city);
    }

 var gender = prompt("Enter your gender:");

    if (gender === "male") {
        document.write("Good Morning Sir.");
    } else if (gender === "female") {
        document.write("Good Morning Ma’am.");
    }


     var color = prompt("Enter traffic signal color:");

    if (color === "red") {
        document.write("Must Stop");
    } else if (color === "yellow") {
        document.write("Ready to move");
    } else if (color === "green") {
        document.write("Move now");
    }

      var maxAge = prompt("Enter max age:");
    var currentAge = prompt("Enter current age:");

    if (currentAge <= maxAge) {
        document.write("You are welcome");
    }

     var fuel = prompt("Enter remaining fuel in litres:");

    if (fuel < 0.25) {
        document.write("Please refill the fuel in your car");
    }

    var a = 4;
if (++a === 5){
    alert("given condition for variable a is true");
}

var b = 82;
if (b++ === 83){
    alert("given condition for variable b is true");
}

var c = 12;

if (c++ === 13){
    alert("condition 1 is true");
}

if (c === 13){
    alert("condition 2 is true");
}

if (++c < 14){
    alert("condition 3 is true");
}

if (c === 14){
    alert("condition 4 is true");
}

var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 

if (totalCost === laborCost + materialCost){ 
    alert("The cost equals"); 
}

if (true){ 
    alert("True"); 
} 

if (false){ 
    alert("False"); 
}

if("car" < "cat"){ 
    alert("car is smaller than cat"); 
}


var subject1 = "english";
var subject2 = "math";
var subject3 = "urdu";
var totalMarks = 300;
var marksObtained1 = parseInt(prompt("Enter marks obtained in " + subject1 + ":"));
var marksObtained2 = parseInt(prompt("Enter marks obtained in " + subject2 + ":"));
var marksObtained3 = parseInt(prompt("Enter marks obtained in " + subject3 + ":"));

var totalObtained = marksObtained1 + marksObtained2 + marksObtained3;
var percentage = (totalObtained / totalMarks) * 100;
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}
document.write("<h1>Mark Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + totalObtained + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = parseInt(prompt("Guess the secret number (between 1 and 10):"));
if (userGuess === secretNumber) {
    alert("Bingo! Correct answer.");
} else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
    alert("Close enough to the correct answer.");
} else {
    alert("Sorry, the correct number was " + secretNumber + ".");
}
var number = parseInt(prompt("Enter a number to check if it is divisible by 3:"));
if (number % 3 === 0) {
    alert(number + " is divisible by 3.");
} else {
    alert(number + " is not divisible by 3.");
}
var number = parseInt(prompt("Enter a number to check if it is even or odd:"));
if (number % 2 === 0) {
    alert(number + " is an even number.");
} else {
    alert(number + " is an odd number.");
}
var temperature = parseInt(prompt("Enter the temperature:"));
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The weather today is normal.");
} else if (temperature > 20) {
    alert("Today's weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today's weather is so cool.");
}
var firstNumber = parseFloat(prompt("Enter the first number:"));
var secondNumber = parseFloat(prompt("Enter the second number:"));
var operation = prompt("Enter the operation (+, -, *, /, %):");
var result;
if (operation === "+") {
    result = firstNumber + secondNumber;
} else if (operation === "-") {
    result = firstNumber - secondNumber;
} else if (operation === "*") {
    result = firstNumber * secondNumber;
} else if (operation === "/") {
    result = firstNumber / secondNumber;
} else if (operation === "%") {
    result = firstNumber % secondNumber;
} else {
    result = "Invalid operation";
}
alert("The result is: " + result);
