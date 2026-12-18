function add(n1, n2) {
  return n1 + n2
}

function sub(n1, n2) {
  return n1 - n2
}

function mul(n1, n2) {
  return n1 * n2
}

function div(n1, n2) {
  return n1 / n2
}

function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}

// Callback Functions -> The functions that are passed as n aregument to the
// higher order function are called as callback functions
arithmeticExecuter(add, 36, 6)
arithmeticExecuter(sub, 36, 6)
arithmeticExecuter(mul, 36, 6)
arithmeticExecuter(div, 36, 6)
