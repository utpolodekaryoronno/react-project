import React from 'react'

const Products3 = (props) => {
   // console.log(props.products3)
   return (
      <div className='mt-5'>
         <h1><strong>Product Name:</strong> {props.products3[1].name}</h1>
         <h1><strong>Product Price:</strong> {props.products3[1].price}</h1>
         <h1><strong>Product Des:</strong> {props.products3[1].description}</h1>
      </div>
   )
}

export default Products3