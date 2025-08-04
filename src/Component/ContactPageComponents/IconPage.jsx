import React from 'react'
import { AllData } from '../../assets/asset'

const IconPage = () => {

    return (
        <>
        <br />
        <br />
        <div className='container'>
        <div className='row'>
            {AllData.filter((value)=>value.category==="contact").map((value,index)=>(
            <div className='col-lg-3 col-md-6 col-12 text-center' key={index}>
                <div className='d-block my-5'>
                    <i className={value.clsname} id="contactIcon"></i>
                </div>
                <h4>{value.title}</h4>
                <p className='text-secondary m-0 p-0'>{value.content}</p>
                <p className='text-secondary m-0 p-0'>{value.mainContent}</p>
                <p >{value.link}</p>
            </div>

        )) }
        </div>
        </div>
        <br />
        <br />
        </>
    )
}

export default IconPage