import React from 'react'

const Products4LoopItem = (props) => {
   console.log(props.item)
  return (
    <div>
      <div className="border p-4 m-2">
         <h3>Name: {props.item.name}</h3>
         <p>Price: {props.item.price}</p>
         <p>Description: {props.item.description}</p>
         <button onClick={props.alert} className='bg-violet-500 hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 py-2 px-4'> Click For Alert </button>
      </div>
    </div>
  )
}

export default Products4LoopItem