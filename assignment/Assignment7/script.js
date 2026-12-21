// Q3. Select main heading using getElementById()
console.log("----- Q3 -----")
const heading = document.getElementById("mainHeading")
console.log(heading)

// Q4. Select all course rows using getElementsByClassName()
console.log("----- Q4 -----")
const courseRows = document.getElementsByClassName("course")
console.log(courseRows)

// Q5. Select all table rows using getElementsByTagName()
console.log("----- Q5 -----")
const allRows = document.getElementsByTagName("tr")
console.log(allRows)

// Q6. Select elements using querySelector()
console.log("----- Q6 -----")
const headingById = document.querySelector("#mainHeading")
console.log(headingById)

const firstCourse = document.querySelector(".course")
console.log(firstCourse)

const table = document.querySelector("table")
console.log(table)

// Q7. Change main heading using innerText
heading.innerText = "Sunbeam Academic Management System"

// Q8. Change subheading using innerHTML (bold text)
const subHeading = document.getElementById("subHeading")
subHeading.innerHTML = "<b>Available Courses at Sunbeam Infotech</b>"
