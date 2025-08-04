import React from 'react'
import Navbar from '../Component/CommonComponents/Navbar'
import HeadText from '../Component/CommonComponents/HeadText'
import FAQAccordianPage from '../Component/FAQPageComponents/FAQAccordianPage'
import MainFAQPage from '../Component/FAQPageComponents/MainFAQPage'
import Footer from '../Component/CommonComponents/Footer'



const FAQPage = () => {
    return (
      <>
      <HeadText/>
      <Navbar/>
      <MainFAQPage/>  
     <FAQAccordianPage/> 
      <Footer/>
      
      </>
    )
}

export default FAQPage