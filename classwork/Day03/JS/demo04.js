function f1(n1, n2) {
  console.log("f1 with 2 values")
}

function f1(n1) {
  console.log("f1 with 1 value")
}

// JS does not support function overloading

f1(7)
f1(8, 9)
