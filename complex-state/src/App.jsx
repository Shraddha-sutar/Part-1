import { useState } from 'react'

// Display Component
const Display = ({ value }) => <h1>{value}</h1>

// Button Component
const Button = ({ onClick, text }) => <button onClick={onClick} style={{ margin: 5 }}>{text}</button>

// History Component
const History = ({ allClicks }) => {
  if (allClicks.length === 0) return <div>the app is used by pressing the buttons</div>
  return <div>button press history: {allClicks.join(' ')}</div>
}

const App = () => {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [allClicks, setAll] = useState([])

  const handleLeftClick = () => {
    setAll(allClicks.concat('L'))
    const updatedLeft = left + 1
    setLeft(updatedLeft)
  }

  const handleRightClick = () => {
    setAll(allClicks.concat('R'))
    const updatedRight = right + 1
    setRight(updatedRight)
  }

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <Display value={left} />
      <Button onClick={handleLeftClick} text="left" />
      <Button onClick={handleRightClick} text="right" />
      <Display value={right} />
      <History allClicks={allClicks} />
    </div>
  )
}

export default App
