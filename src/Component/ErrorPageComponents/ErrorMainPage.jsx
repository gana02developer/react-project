import React from 'react'
import { useNavigate } from 'react-router-dom'

const ErrorMainPage = () => {

    const navigate=useNavigate()

    return (
        <>
        <br /><br />
        <br /><br />
        <div className='text-center'>
            <h1 className='errorFont'>ERROR 404</h1><br />
            <h4>Opps!</h4><br />
            <p>The page you’re looking for isn’t available. Try to search again or <br /> use the go back button below.</p>
            <br />
            <button onClick={()=>navigate("/")} className='btn btn-dark text-white'>Back To Home</button>
        </div>
        <br /><br />
        <br /><br />
        </>
    )
}

export default ErrorMainPage