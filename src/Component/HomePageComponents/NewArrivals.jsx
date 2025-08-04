import React from 'react'

import { AllData } from '../../assets/asset'
import { useNavigate } from 'react-router-dom'


const NewArrivals = () => {

  const Navigate =useNavigate()

  return (
    <>
      <h2 className='text-center'><span className='text-secondary'>You are in</span> new arrivals</h2>
      <br />
    <div className='container'>
      <div className='row'>
          { AllData.filter((value)=>(value.category==="cardimage")) .map((value,index)=>(
        <div className='col-lg-3 col-md-6'key={index} onClick={()=>Navigate(`/product/${value.id}`)}>  
            <div className='card mb-3' id="newCard">
              <img src={value.img} alt=""/>
            <div className='card-body'>
              <p className='text-secondary'>{value.text}</p>
              <h5 className='fw-normal'>{value.content}</h5>
              <p>{value.price}</p>
              <i className="bi bi-heart" id="iconOne"></i>
              <i className="bi bi-search" id="iconTwo"></i>
              <i className="bi bi-bag" id="iconThree" onClick={()=>Navigate(`/product/${value.id}`)}></i>
            </div>
          </div>
        </div>
          ))
          }
      </div>
    </div>
    <br />
    </>
  )
}

export default NewArrivals