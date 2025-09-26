import { useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("Hello World!")

  const clickedButton = () => {
    setMessage("Yo Wassup!")
  }

  return (
    <>
      <h1>{message}</h1>
      <button onClick={clickedButton}>Update Text</button>
    </>
  )
}

export default App
