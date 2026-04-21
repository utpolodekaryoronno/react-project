import React from 'react'

const exploreStyle = {
   border: '2px solid #000',
   padding: '50px 100px',
   backgroundColor: 'red',
   margin: '25px auto',
   maxWidth: '500px',
   with:'100%',
   textAlign:'center',
}


const ExploreDyData = (props) => {

//   console.log(props);

   return (
      <div style={exploreStyle}>
         <h2>Explore Dynamic Data</h2>
         <h3>Name: {props.name}</h3>
         <h4>Age: {props.age}</h4>
         <h4>Skill: {props.skill}</h4>
      </div>
   )
}

export default ExploreDyData