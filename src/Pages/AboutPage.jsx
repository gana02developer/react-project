import React from 'react'
import Navbar from '../Component/CommonComponents/Navbar'
import HeadText from '../Component/CommonComponents/HeadText'
import MainPage from '../Component/AboutPageComponents/MainPage'
import AboutTabPage from '../Component/AboutPageComponents/AboutTabPage'
import Footer from '../Component/CommonComponents/Footer'


const AboutPage = () => {

    return (
      <>
      <HeadText/>
      <Navbar />
      <MainPage/>
      <AboutTabPage/>
      <Footer/>
      </>
    )
}

export default AboutPage