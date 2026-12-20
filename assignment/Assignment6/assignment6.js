// Assignment 6 - Student Management System Using JavaScript

const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
]

// 1. Display all student records
console.log("----- 1. All students -----")
console.log(students)

// 2. Display only name, email and course using map()
console.log("----- 2. Name, email and course -----")
const details = students.map((s) => {
  return { name: s.name, email: s.email, course: s.course }
})
console.log(details)

// 3. Students enrolled in MERN Stack using filter()
console.log("----- 3. MERN Stack students -----")
const mernStudents = students.filter((s) => s.course == "MERN Stack")
console.log(mernStudents)

// 4. Students who scored more than 75 marks using filter()
console.log("----- 4. Marks more than 75 -----")
const toppers = students.filter((s) => s.marks > 75)
console.log(toppers)

// 5. Find the student whose id is 3 using find()
console.log("----- 5. Student with id 3 -----")
const student3 = students.find((s) => s.id == 3)
console.log(student3)

// 6. Sort students by marks in descending order using sort()
console.log("----- 6. Sorted by marks (high to low) -----")
const sortedStudents = [...students].sort((a, b) => b.marks - a.marks)
console.log(sortedStudents)

// 7. Names of all students in uppercase using map()
console.log("----- 7. Names in uppercase -----")
const upperNames = students.map((s) => s.name.toUpperCase())
console.log(upperNames)
