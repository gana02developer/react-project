import React from 'react'

const HeadText = () => {
  return (
    <>
    <div className='border-bottom'>
            <div className='head'>
                <div className='container d-flex pt-2 justify-content-between w-100 '>
            <div>
                <p>Free shipping on US orders $100+ & Free exchanges</p>
            </div>
          <div>
                <select name="" id="option" className='mx-3'>
                    <option value="" hidden>English</option>
                    <option value="">French</option> 
                    <option value="">German</option>
                    <option value="">Spanish</option>
                </select>
                <select name="" id="option" className='mx-3'>
                    <option value="" hidden>USD</option>
                    <option value="">EURO</option> 
                    <option value="">AUD</option>
                </select>
             </div>
            </div>
        </div>
    </div>
    
    </>
  )
}

export default HeadText