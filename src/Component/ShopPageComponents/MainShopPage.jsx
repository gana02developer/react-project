import React from 'react'
import { useNavigate } from 'react-router-dom'

const MainShopPage = () => {

  const navigate=useNavigate()

    return (
        <>
        <br />
        <br />
       <div className='m-3'>
            <h1 className='text-center contact'>Shop</h1>
            <p className='text-center my-3 cursur'><span className='text-dark'  onClick={()=>navigate("/")}>Home</span><span className='text-secondary'>/Shop</span></p>
       </div>
        </>
    )
}

export default MainShopPage