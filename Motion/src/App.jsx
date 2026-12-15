import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import PinchRotate from './Components/PinchRotate'
import Event_practice from './Components/Event_practice'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <PinchRotate/>
     <Event_practice/>
    </>
  )
}

export default App
