import React from 'react'
import { Link } from 'react-router-dom'


const Navigation = () => {
  return (
    <div className='bg-gray-800 p-4 text-white'>
      <nav className="flex justify-center py-5 gap-10">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/services"}>Services</Link>
        <Link to={"/contact"}>Contact</Link> 
      </nav>
    </div>
  )
}

export default Navigation

