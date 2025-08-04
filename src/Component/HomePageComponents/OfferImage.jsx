import React from 'react'
 
import { AllData } from '../../assets/asset'
import { useNavigate } from 'react-router-dom'

const OfferImage = () => {

    const navigate =useNavigate()

    return (
        <>
        <br />
        <div className='mx-5 my-3'>
           <div className='row'>
             { AllData.filter((value)=>value.category==="offer").map((value,index)=>( 
        <div className='col-lg-6 col-md-12' key={index}>
            <div className='imageHover mb-2'>
                 <div className={value.img}  id="img">
                    <div className='p-5'>
                        <h2 className='text-light p-1'>{value.content}</h2>
                        <h1 className='text-light p-1 fw-bold'>{value.offerContent}</h1>
                        <h2 className='text-light'>{value.mainContent}</h2><br />
                        <button className='btn btn-light text-dark' onClick={()=>navigate('/shop')}>Shop Now</button>
                    </div>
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

export default OfferImage