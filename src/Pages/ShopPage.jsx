import React from 'react'
import Navbar from '../Component/CommonComponents/Navbar'
import HeadText from '../Component/CommonComponents/HeadText'
import MainShopPage from '../Component/ShopPageComponents/MainShopPage'
import ShopConceptPage from '../Component/ShopPageComponents/ShopConceptPage'
import ShopCardPage from '../Component/ShopPageComponents/ShopCardPage'
import Footer from '../Component/CommonComponents/Footer'


const ShopPage = () => {

    return (
      <>
      <HeadText/>
      <Navbar/>
      <MainShopPage/>
      <ShopConceptPage/>
      <ShopCardPage/>
      <Footer/>
      </>
    )
}

export default ShopPage