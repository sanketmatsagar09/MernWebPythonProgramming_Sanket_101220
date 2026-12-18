// Higher Order functions
// A function that accepts another function in to its parameter
// OR
// a function that returns an function is called as higher order function

function higherOrderFunction(fn) {
  fn()
}

function f1() {
  console.log("f1 is called")
}

function f2() {
  console.log("f2 is called")
}

function f3() {
  console.log("f3 is called")
}

higherOrderFunction(f1)
higherOrderFunction(f2)
higherOrderFunction(f3)
