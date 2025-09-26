const object1 = {
    name: 'Shraddha Sutar',
    age: 21,
    education: 'MCA',
    
  }
  
  const object2 = {
    name: 'Full Stack web application development',
    level: 'intermediate studies',
    size: 5,
  }
  
  const object3 = {
    name: {
      first: 'Dan',
      last: 'Abramov',
    },
    grades: [2, 3, 5, 3],
    department: 'Sivaji University',
  }
console.log(object1.name)         // Arto Hellas is printed
const fieldName = 'age'
console.log(object1[fieldName])    // 35 is printed
const fieldName1 = 'education'
console.log(object1[fieldName1])    // MCA is printed