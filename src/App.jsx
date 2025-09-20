import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(5)

  const addVal = () => {
    if(count<10){
      count = count + 1
      setCount(count)
    }
  }

  const subVal = () => {
    if(count>0){
      count = count - 1
      setCount(count)
    }
  }

  return (
    <>
      <h1>Counter Webpage</h1>
      <h2>Count: {count}</h2>

      <button
      onClick={addVal}
      >Increase Value</button>
      <br></br>
      <button
      onClick={subVal}
      >Decrease Value</button>
    </>
  )
}

export default App
