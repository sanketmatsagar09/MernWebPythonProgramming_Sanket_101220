// Section 1: JavaScript Basic Data Types

// Q1. Identify Data Types
console.log("----- Q1 -----")

let num = 25
let str = "Kolhapur"
let isActive = true
let notDefined
let empty = null
let person = { name: "Sanket", age: 22 }
let colors = ["red", "green", "blue"]

console.log(num, typeof num)
console.log(str, typeof str)
console.log(isActive, typeof isActive)
console.log(notDefined, typeof notDefined)
console.log(empty, typeof empty)
console.log(person, typeof person)
console.log(colors, typeof colors)

// Q2. Basic Operations
console.log("----- Q2 -----")

let num1 = 20
let num2 = 6

console.log("Addition - " + (num1 + num2))
console.log("Subtraction - " + (num1 - num2))
console.log("Multiplication - " + num1 * num2)
console.log("Division - " + num1 / num2)
console.log("Modulus - " + (num1 % num2))

// Q3. String Operations
console.log("----- Q3 -----")

let fullName = "Sanket Matsagar"

console.log("Length - " + fullName.length)
console.log("Uppercase - " + fullName.toUpperCase())
console.log("Lowercase - " + fullName.toLowerCase())
console.log("First character - " + fullName[0])

// Section 2: Functions

// Q4. Simple Function
console.log("----- Q4 -----")

function greet() {
  console.log("Hello, Welcome to JavaScript!")
}

greet()

// Q5. Function with Parameters
console.log("----- Q5 -----")

function add(a, b) {
  const sum = a + b
  console.log("Sum - " + sum)
  return sum
}

add(15, 25)

// Q6. Function with Return Value
console.log("----- Q6 -----")

function isEven(num) {
  if (num % 2 == 0) {
    return true
  } else {
    return false
  }
}

console.log("Is 8 even - " + isEven(8))
console.log("Is 7 even - " + isEven(7))

// Q7. Arrow Function
console.log("----- Q7 -----")

// normal function
// function square(num) {
//   return num * num
// }

// arrow function
const square = (num) => num * num

console.log("Square of 6 - " + square(6))

// Q8. Default Parameters
console.log("----- Q8 -----")

function calculateArea(radius = 1) {
  return Math.PI * radius * radius
}

console.log("Area with default radius - " + calculateArea())
console.log("Area with radius 5 - " + calculateArea(5))
