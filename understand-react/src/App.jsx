import { useState } from 'react'
import './App.css'
import Products from './components/Products/Products'
import Products2 from './components/Products2/Products2'
import Products3 from './components/Products3/Products3'
import Products4LoopItem from './components/Products4LoopItem/Products4LoopItem'

function App() {

  // Data sending with object 
  const  products = {
    name: 'Samsung',
    price: 15000
  }

  // Data sending with array 
  const products2 = ['Computer', 'Leptop', 'Mobile', 'Teb'];


 // Data sending with array object
 const products3 = [
    {name: 'Lava Ultra', price:20000, description:'dsfhilsdf sdfhsdsd hdsisdisdf sdjsdjweo se'},
    {name: 'iPhone', price:25200, description:'kknhiyr sdfhsdsd hdsisdisdf sdjsdjweo se'},
    {name: 'Nokia', price:14780, description:'dsfhiwwwrrlsdf ttree hdsisdisdf sdjsdjweo se'},
 ];

  // Data sending with array object map-loop
 const products4 = [
    {name: 'Xiaomi', price:200700, description:'dsfhilsdf sdfhsdsd hdsisdisdf sdjsdjweo se'},
    {name: 'Oppo', price:2525800, description:'kknhiyr sdfhsdsd hdsisdisdf sdjsdjweo se'},
    {name: 'Huawei', price:1472280, description:'dsfhiwwwrrlsdf ttree hdsisdisdf sdjsdjweo se'},
 ];

 const ClickAlert = () =>{
  alert("Alerting");
 }

  return (
    <>
      <Products
        products = {products}>
      </Products>

      <Products2 
        products2 = {products2}>
      </Products2>

      <Products3
        products3= {products3}>
      </Products3>



      {
        products4.map(item => <Products4LoopItem 
        item = {item}
        alert = {ClickAlert}
        >

        </Products4LoopItem>)
      }
      
    </>
  )
}

export default App
