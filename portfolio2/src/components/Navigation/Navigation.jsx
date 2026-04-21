import React from 'react'
import './Navigation.css'

const Navigation = () => {
  return (
    <div>
      <nav className='nav-list'>
         <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Blogs</a></li>
            <li><a href="#">Service</a></li>
            <li><a href="#">Explore</a></li>
         </ul>
      </nav>
    </div>
  )
}

export default Navigation