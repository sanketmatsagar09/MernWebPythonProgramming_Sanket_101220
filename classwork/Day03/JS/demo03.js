function f1(n1, n2) {
  console.log("f1 is called")
}

f1(5, 15)
f1(5, 15, 25)
f1(5)
f1()

function f2(value) {
  console.log(`value - ${value} , type of value - ${typeof value}`)
}

f2(50)
f2(45.5)
f2("kolhapur")
f2("pune", 100)
f2()
