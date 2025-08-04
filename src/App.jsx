import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from "./Pages/HomePage"
import About from "./Pages/AboutPage"
import Contact from "./Pages/ContactPage"
import FAQ from "./Pages/FAQPage"
import Shop from "./Pages/ShopPage"
import Product from "./Pages/ProductPage"
import Error from "./Pages/ErrorPage"


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/faq" element={<FAQ/>}/>
    <Route path="/shop" element={<Shop/>}/>
    <Route path="/product/:id" element={<Product/>}/>
    <Route path="*" element={<Error/>}/>
    

    </Routes>
    </BrowserRouter>
    
    
  )
}

export default App