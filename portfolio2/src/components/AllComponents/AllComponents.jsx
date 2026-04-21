import React from 'react'

import Home from '../Home/Home'
import Blogs from '../Blogs/Blogs'
import Services from '../Services/Services'
import ExploreDyData from '../ExploreDynamicData/ExploreDyData'
import Navigation from '../Navigation/Navigation'
import Footer from '../Footer/Footer'



const AllComponents = () => {
  return (
    <div>
      <Navigation></Navigation>
      <Home></Home>
      <h1 className='text-green-500 text-center'>Vite + React</h1>
      <Blogs></Blogs>

      <Services></Services>

      <ExploreDyData name='Habul' age='20' skill='Laravel Developer'></ExploreDyData>
      <ExploreDyData name='Kabul' age='55' skill='IOS Developer'></ExploreDyData>
      <ExploreDyData name='Babul' age='30' skill='Mobile Developer'></ExploreDyData>

      <Footer></Footer>
    </div>
  )
}

export default AllComponents