const arr1 = [2, 3, 5, 8, 11, 12]

// display the even number from the array
//const arr2 = arr1.filter((e) => e % 2 == 0)
//console.log(arr2)

// arr1.filter((e) => e % 2 == 0).forEach((e) => console.log(e))

// display square of all numbers from the array
arr1.map((e) => e * e).forEach((e) => console.log(e))

// display all numbers from the array prefixed with Num
arr1.map((e) => "Num - " + e).forEach((e) => console.log(e))

// display square of all odd numbers
arr1
  .filter((e) => e % 2 != 0)
  .map((e) => e * e)
  .forEach((e) => console.log(e))
