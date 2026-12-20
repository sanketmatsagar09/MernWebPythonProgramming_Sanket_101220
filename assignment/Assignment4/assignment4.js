// Q1. Student Object and JSON Handling
console.log("----- Q1 -----")

const student = {
  studentId: 101,
  fullName: "Sanket Matsagar",
  email: "sanket@example.com",
  course: "Python Web",
  marks: [78, 85, 92, 66, 74],
}

// object to JSON string
const studentJson = JSON.stringify(student)
console.log(studentJson)

// JSON string to object
const studentObj = JSON.parse(studentJson)
console.log(studentObj)

// Q2. Student List Using Arrays
console.log("----- Q2 -----")

const students = ["Rahul", "Priya", "Amit", "Sneha"]

// print the list
console.log(students)

// add a new student
students.push("Rohan")
console.log(students)

// remove the first student
students.shift()
console.log(students)

// total number of students
console.log("Total students - " + students.length)

// last student
console.log("Last student - " + students[students.length - 1])

// Q3. Marks Processing Using Array Methods
console.log("----- Q3 -----")

let marks = [35, 67, 82, 49, 90, 58]

// passed students (marks >= 50)
const passedMarks = marks.filter((m) => m >= 50)
console.log(passedMarks)

// marks in percentage format
const percentMarks = marks.map((m) => m + "%")
console.log(percentMarks)

// any student above 85
const above85 = marks.some((m) => m > 85)
console.log("Any student above 85 - " + above85)
