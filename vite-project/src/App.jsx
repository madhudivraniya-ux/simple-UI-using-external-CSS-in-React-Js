import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Componet/Header'
import Hero from './Componet/Hero'
import Services from './Componet/Services'

function App() {
  const [count, setCount] = useState(0)

  return (
  <>
  <Header/>
  <Hero/>
  <Services/>
  </>
  )
}

export default App
