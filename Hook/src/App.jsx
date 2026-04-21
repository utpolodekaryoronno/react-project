import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState } from 'react'


function App() {
  const [price, setPrice] = useState(10);

  const priceIncrease = () =>{
    const newPrice = price + 1;
    setPrice(newPrice)
  }

  const priceDecrease = () =>{
    const newPrice = price - 1;
    setPrice(newPrice)
  }

  return (
    <>
      <h2>Price: {price}</h2>

      <button onClick={priceIncrease}>Increase</button> &nbsp; &nbsp;
      <button onClick={priceDecrease}>Decrease</button>

      <h4>Price : {price}</h4>
    </>
  )
}

export default App
