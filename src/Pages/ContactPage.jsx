import React from 'react'
import Navbar from '../Component/CommonComponents/Navbar'
import HeadText from '../Component/CommonComponents/HeadText'
import MainContent from '../Component/ContactPageComponents/MainContent'
import Footer from '../Component/CommonComponents/Footer'
import IconPage from '../Component/ContactPageComponents/IconPage'
import FormPage from '../Component/ContactPageComponents/FormPage'

const ContactPage = () => {

    return (
      <>
      <HeadText/>
      <Navbar />
      <MainContent/>
      <IconPage/>
      <FormPage/>
      <Footer/>
      </>
    )
}

export default ContactPage