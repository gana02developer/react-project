import React from 'react'
import { useParams } from 'react-router-dom'
import {AllData} from "../../assets/asset"


const MainProductPage = () => {
    
     var { id } = useParams()

    var selectedProduct = AllData.find(a => a.id === Number(id))
    
    return (
        <>
            <div className='container'>
                <div className='row my-5'>
                     <div className='col-lg-6 col-md-6 mb-4'>
                        <div className='card'>
                            <img src={selectedProduct.img} alt="" />
                        </div>
                    </div>

                    <div className='col-lg-6 col-md-6 mb-4'>
                    <h2>{selectedProduct.content}</h2>
                    <h4><i className="bi bi-star-fill text-warning"></i><i className="bi bi-star-fill text-warning"></i><i className="bi bi-star-fill text-warning"></i><i className="bi bi-star-fill text-warning"></i><i className="bi bi-star-fill text-warning"></i></h4>
                    <br />
                    <h1 className='text-secondary'>{selectedProduct.price}</h1>
                    <br />
                    <p className='text-secondary'>
                        A product short description is a concise and brief overview of a product, providing key information to potential customers. Typically, it is a brief summary that highlights the most important features, benefits, and characteristics of the product. The goal is to quickly communicate relevant details to the consumer and entice them to learn more or make a purchase.
                    </p>
                    <br />
                    <h5>Color: Yellow</h5>

                    <div className='d-flex'>
                        <div className='bg-success px-3 py-3 me-1' id="productId"></div>
                        <div className='bg-danger px-3 py-3 me-1' id="productId"></div>
                        <div className='bg-warning px-3 py-3 me-1' id="productId"></div>
                        <div className='bg-secondary px-3 py-3 me-1' id="productId"></div>
                        <div className='bg-info px-3 py-3' id="productId"></div>
                    </div>
                    <br />
                    <h5>Size:Large</h5>
                    
                    <div className='d-flex align-items-center'>
                        <button className=' btn bg-dark text-light d-inline p-2 mx-2'>Large</button>
                        <button className='btn mx-2' id="productId">Medium</button>
                        <button className='btn ' id="productId">Small</button>
                    </div>
                    <br />
                    <div className='d-flex gap-5'>
                        <div className='d-flex gap-5'>
                            <h3 className='fw-normal'>-</h3>
                            <h3 className='fw-normal'>1</h3>
                            <h3 className='fw-normal'>+</h3>
                        </div>
                        <div>
                            <button className='btn btn-dark text-light'>Add to cart</button>
                        </div>
                    </div>
                  </div>
                 </div>
            </div>
        </>
    )
}

export default MainProductPage