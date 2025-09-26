// Arrow function with two parameters
const sum = (p1, p2) => {
    console.log(p1)
    console.log(p2)
    return p1 + p2
  }
  
  // Call the function
  const result = sum(1, 5)
  console.log(result)  // 6
  
  // Arrow function with single parameter
  const square = p => {
    console.log(p)
    return p * p
  }
  
  // Call the single parameter function
  const sqResult = square(4)
  console.log(sqResult)  // 16


  
const t = [1, 2, 3]
const tSquared = t.map(p => p * p)
// tSquared is now [1, 4, 9]
console.log(tSquared)

function product(a, b) {
    return a * b
  }
  // function declaration
  const result1 = product(2, 6)
  console.log(result1)
// result is now 12
  
//function expreesion
  const average = function(a, b) {
    return (a + b) / 2
  }
  const result3 = average(2, 5)
  console.log(result3)
 // result is now 3.5