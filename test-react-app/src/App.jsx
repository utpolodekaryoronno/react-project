import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {

  return (
    <div>
      <Home></Home>
      <About></About>
      <Contact></Contact>
    </div>
  )
}

export default App
