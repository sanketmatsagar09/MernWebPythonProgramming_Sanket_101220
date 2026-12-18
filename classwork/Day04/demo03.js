// constructor function
function Person(name = "", age = 0) {
  this.name = name
  this.age = age
}

const p1 = new Person()
console.log(p1)

const p2 = new Person("akash", 21)
console.log(p2)

const p3 = new Person("pooja", 23)
p3.mobile = "9000000005"
console.log(p3)

const p4 = new Person("aditya", 24)
p4.city = "kolhapur"
console.log(p4)
