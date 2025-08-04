import React from 'react'
import {AllData} from "../../assets/asset"
import { useNavigate } from 'react-router-dom'

const ShopCardPage = () => {

        const Navigate =useNavigate()

    return (
        <>
        <br /><br />
    <div className='container'>
        <div className='row'>
            {AllData.filter((value)=>value.category==="shop").map((value,index)=>(
            <div className='col-lg-4 col-md-6 my-3' key={index} >
                <div className='card ShopIcon' >
                    <img src={value.img} alt="" onClick={()=>Navigate(`/product/${value.id}`)}/>
                    <div className='card-body'>
                        <p className='text-secondary p-0 m-0'>{value.title}</p>
                        <h6 className='fw-normal'>{value.content}</h6>
                        <p className='text-secondary p-0 m-0'>{value.price}</p>

                        <i className="bi bi-heart" id="iconShopOne"></i>
                        <i className="bi bi-search" id="iconShopTwo"></i>
                        <i className="bi bi-bag" id="iconShopThree" onClick={()=>Navigate(`/product/${value.id}`)}></i>
                    </div>
                    </div>
                </div>
                ))}
                        
                    </div>
                </div>
            <br /><br />
            <br /><br />
        </>
    )
}

export default ShopCardPage