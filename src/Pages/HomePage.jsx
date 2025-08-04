import React from 'react'
import Navbar from '../Component/CommonComponents/Navbar'
import Heroslider from '../Component/HomePageComponents/Heroslider'
import NewArrivals from '../Component/HomePageComponents/NewArrivals'
import Footer from '../Component/CommonComponents/Footer'
import HeadText from '../Component/CommonComponents/HeadText'
import OfferImage from '../Component/HomePageComponents/OfferImage'
import LogoSlider from '../Component/HomePageComponents/LogoSlider'
import BlogsInsight from '../Component/HomePageComponents/BlogsInsight'

const HomePage = () => {

  
  
    return (
      <>
      <HeadText/>
      <Navbar/>
      <Heroslider/>
      <NewArrivals />
      <OfferImage/>
      <LogoSlider/>
      <BlogsInsight/>
      <Footer/>
      </>
    )
}

export default HomePage