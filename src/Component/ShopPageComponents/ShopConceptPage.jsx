import React from 'react'

const ShopConceptPage = () => {

    return (
        <>
        <br /><br />
        <br /><br />
        
            <div className='container'>
                <div className='row'>
                <div className='col-lg-6 col-md-6 col-12 text-start mb-4'>
                    <p className='text-secondary p-0 m-0'>Showing 1–12 of 47 results</p>
                </div>
                <div className='col-lg-6 col-md-6 col-12 mb-3'> 
                    <div className='row'>
                        <div className='col-lg-4 text-end' id="ShopNone">
                            <p >show 12 15 30</p>
                        </div>
                        <div className='col-lg-4 text-center'>
                            <select>
                                <option value="" >Default sorting</option>
                                <option value="">Sort by popularity</option> 
                                <option value="">Sort by average rating</option> 
                                <option value="">Sort by latest</option> 
                                <option value="">Sort by price : low to high</option> 
                                <option value="">Sort by price : high to low</option> 
                            </select>
                        </div> 
                        <div className='col-lg-3 ms-4 text-end' id="ShopNone">
                                <h4 className='d-inline px-2'><i className="bi bi-ui-checks-grid"></i></h4>
                                <h3 className='d-inline'><i className="bi bi-card-list"></i></h3>
                        </div>
                    </div>     
                </div>
               </div>
            </div>
            <br /><br />
            
        </>
    )
}

export default ShopConceptPage