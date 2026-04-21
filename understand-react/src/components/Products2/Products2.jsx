import React from 'react'

const Products2 = (props) => {
   // console.log(props.products2)
  return (
    <div className='mt-5'>

      <h2>Product Length: <strong>{props.products2.length}</strong> </h2>
      <h2>Product Index Value: <strong> {props.products2[2]} </strong> </h2>
      
   </div>
  )
}

export default Products2