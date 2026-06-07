 // ==========================================
// Question 1: Grading System
// ==========================================
function getGrade(marks) {
    if (marks < 0 || marks > 100) return "Invalid marks";
    if (marks >= 90) return "A+";
    else if (marks >= 80) return "A";
    else if (marks >= 70) return "B";
    else if (marks >= 60) return "C";
    else if (marks >= 50) return "D";
    else return "Fail";
}
console.log("Q1 Grade:", getGrade(85)); 

// ==========================================
// Question 2: Even or Odd Number Checker
// ==========================================
function checkEvenOrOdd(number) {
    if (number % 2 === 0) return "Even";
    else return "Odd";
}
console.log("Q2 Even/Odd:", checkEvenOrOdd(7));

// ==========================================
// Question 3: Multiplication Table
// ==========================================
function printMultiplicationTable(num) {
    console.log("\n--- Table of " + num + " ---");
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}
printMultiplicationTable(5);

// ==========================================
// Question 4: Sum of Natural Numbers
// ==========================================
function sumOfNaturalNumbers(N) {
    let sum = 0;
    for (let i = 1; i <= N; i++) {
        sum += i;
    }
    return sum;
}
console.log("\nQ4 Sum of N numbers:", sumOfNaturalNumbers(10));

// ==========================================
// Question 5: Largest of Three Numbers
// ==========================================
function findLargest(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) return num1;
    else if (num2 >= num1 && num2 >= num3) return num2;
    else return num3;
}
console.log("Q5 Largest Number:", findLargest(15, 42, 23));