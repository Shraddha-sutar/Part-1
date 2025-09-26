// Step 1.5 — parts as array + map

const Header = ({ course }) => {
  console.log('Header props:', { course })
  return <h1>{course}</h1>
}

const Part = ({ part }) => {
  // safe: part is object -> use part.name and part.exercises
  return <p>{part.name} {part.exercises}</p>
}

const Content = ({ parts }) => {
  console.log('Content props parts:', parts)
  return (
    <div>
      {parts.map((p, index) => (
        <Part key={index} part={p} />
      ))}
    </div>
  )
}

const Total = ({ parts }) => {
  const total = parts.reduce((sum, p) => sum + p.exercises, 0)
  return <p>Number of exercises {total}</p>
}

const App = () => {
  const course = 'Half Stack application development'
  const parts = [
    { name: 'Fundamentals of React', exercises: 10 },
    { name: 'Using props to pass data', exercises: 7 },
    { name: 'State of a component', exercises: 14 }
  ]

  return (
    <div>
      <Header course={course} />
      <Content parts={parts} />
      <Total parts={parts} />
    </div>
  )
}

export default App
