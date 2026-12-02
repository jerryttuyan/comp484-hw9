// ==========================
// Part 1: Date Display
// ==========================

// TODO:
// 1. Create a Date object
var date = new Date();

// 2. Get the current month, day, and year
var month = date.getMonth();
var day = date.getDate();
var year = date.getFullYear();

// 3. Adjust month if needed (JavaScript months are 0-based)
month = month + 1;

// 4. Add leading zeros to month/day if needed
month = month.toString().padStart(2, "0");
day = day.toString().padStart(2, "0");

// 5. Create a string in the format: "Today is MM/DD/YYYY"
var dateMessage = "Today is " + month + "/" + day + "/" + year;

// 6. Display the result in the element with id="dateOutput"
document.getElementById("dateOutput").textContent = dateMessage;

// ==========================
// Part 2: Number Conversion
// ==========================

// TODO:
// 1. Create at least 4 separate variables:
//    - at least 2 numeric strings (example: "42")
//    - at least 1 decimal string (example: "19.75")
//    - at least 1 non-numeric string (example: "hello")

var value1 = "28";
var value2 = "150";
var value3 = "3.33";
var value4 = "software";

// TODO:
// 2. For EACH variable:
//
//    a. Convert the value using Number()
var number1 = Number(value1);
var number2 = Number(value2);
var number3 = Number(value3);
var number4 = Number(value4);

//    b. Check if it is NaN using Number.isNaN()
var isNaN1 = Number.isNaN(number1);
var isNaN2 = Number.isNaN(number2);
var isNaN3 = Number.isNaN(number3);
var isNaN4 = Number.isNaN(number4);

//    c. Check if it is an integer using Number.isInteger()
var isInteger1 = Number.isInteger(number1);
var isInteger2 = Number.isInteger(number2);
var isInteger3 = Number.isInteger(number3);
var isInteger4 = Number.isInteger(number4);

// TODO:
// 3. For EACH value, create a sentence showing:
//    - original value
//    - converted value
//    - whether it is NaN
//    - whether it is an integer
//
// Example format (you must create your own variables):
// "Original: '42' -> Converted: 42 -> isNaN: false -> isInteger: true"

var result1 =
  "Original: '" +
  value1 +
  "' → Converted: " +
  number1 +
  " → isNaN: " +
  isNaN1 +
  " → isInteger: " +
  isInteger1;

var result2 =
  "Original: '" +
  value2 +
  "' → Converted: " +
  number2 +
  " → isNaN: " +
  isNaN2 +
  " → isInteger: " +
  isInteger2;

var result3 =
  "Original: '" +
  value3 +
  "' → Converted: " +
  number3 +
  " → isNaN: " +
  isNaN3 +
  " → isInteger: " +
  isInteger3;

var result4 =
  "Original: '" +
  value4 +
  "' → Converted: " +
  number4 +
  " → isNaN: " +
  isNaN4 +
  " → isInteger: " +
  isInteger4;

// TODO:
// 4. Combine all your results into ONE string
//    (you can use + to join multiple strings)

var conversionMessage =
  "<p>" +
  result1 +
  "</p>" +
  "<p>" +
  result2 +
  "</p>" +
  "<p>" +
  result3 +
  "</p>" +
  "<p>" +
  result4 +
  "</p>";

// TODO:
// 5. Display the final result inside the element:
//    id="numberConversionOutput"

document.getElementById("numberConversionOutput").innerHTML = conversionMessage;

// ==========================
// Part 3: Math & Formatting
// ==========================

// TODO:
// 1. Create at least 2-3 numeric variables

var numA = 12.5;
var numB = 3.75;
var numC = 8;

// 2. Perform calculations:
//    - at least one addition
var sum = numA + numB;

//    - at least one other operation (subtract, multiply, or divide)
var product = numA * numB;
var quotient = numC / numB;

// 3. Use at least ONE of the following:
//    - toFixed()
//    - toLocaleString()
//    - Number.parseInt()
//    - Number.parseFloat()
var formattedSum = sum.toFixed(2);
var formattedProduct = product.toFixed(2);
var formattedQuotient = quotient.toFixed(2);

var formattedNumA = numA.toFixed(2);
var formattedNumB = numB.toFixed(2);
var formattedNumC = numC.toFixed(2);

// 4. Build a string showing your results
var mathMessage =
  "<p>Sum: " +
  formattedNumA +
  " + " +
  formattedNumB +
  " = " +
  formattedSum +
  "<br>Product: " +
  formattedNumA +
  " * " +
  formattedNumB +
  " = " +
  formattedProduct +
  "<br>Quotient: " +
  formattedNumC +
  " / " +
  formattedNumB +
  " = " +
  formattedQuotient +
  "</p>";

// 5. Display the results inside the element with id="mathOutput"
document.getElementById("mathOutput").innerHTML = mathMessage;

// ==========================
// Part 4: Conditionals
// ==========================

// TODO:
// 1. Write at least TWO if/else statements
//
// Ideas:
// - check if a value is NaN
// - check if a number is an integer
// - check if a result is greater than a certain value

var validMessage;
if (isNaN1) {
  validMessage = "The value '" + value1 + "' is not a valid number.";
} else {
  validMessage = "The value '" + value1 + "' is a valid number.";
}

var integerMessage;
if (isInteger3) {
  integerMessage = "The value '" + value3 + "' is an integer.";
} else {
  integerMessage = "The value '" + value3 + "' is not an integer.";
}

// 2. Display a message on the page based on the condition
//    (append it to an existing section or create a new message)

document.getElementById("numberConversionOutput").innerHTML +=
  "<p>" + validMessage + "</p>";

document.getElementById("mathOutput").innerHTML +=
  "<p>" + integerMessage + "</p>";
