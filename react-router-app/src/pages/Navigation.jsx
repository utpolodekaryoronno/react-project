import React from 'react'
import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <div className='py-3 bg-gray-400 text-white'>
      <nav>
         <ul className='flex justify-center gap-20'>
         <li><Link to = {"/"}>Home</Link></li>
         <li><Link to = {"/about"}>About</Link></li>
         <li><Link to = {"/contact"}>Contact</Link></li>
         <li><Link to = {"/blog"}>Blog</Link></li>
         </ul>
      </nav>
    </div>
  )
}

export default Navigation