import React from 'react'

const Products = (props) => {
   // console.log(props)
  return (
    <div>
      <h2>Product Name: {props.products.name}</h2>
      <h2>Product Price: {props.products.price}</h2>
    </div>
  )
}

export default Products
