import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AllData} from '../../assets/asset'

const Navbar = () => {
    
    const navigate =useNavigate()

    const [input,setInput]=useState('')
    const [ filterData, setFilterData ] = useState([])

    const findData= AllData.filter((a)=>a.category==="shop")

    const SearchFun = () => (
        setFilterData(findData.filter((a) => a.title.toLowerCase().includes(input.toLowerCase())))        
    )



    return (
        <>
        <div className='container navbarMenu'>
            <div className='menuContent'>
                <div className='menu'>
                <h3 data-bs-target="#offcanvasTop" data-bs-toggle="offcanvas"><i className="bi bi-list"></i></h3>
               </div>
               <div className='ps-3 fst-italic'>
                <h1 className='mixtasFont'>Mixtas</h1>
               </div >
            </div>
            <div className='menuOne'>
                <div className='d-flex gap-5 px-5 navbaricons '>
                    <h3  className='fw-normal' onClick={()=>navigate("/")}>Home</h3>
                    <h3 className='fw-normal' onClick={()=>navigate("/shop")}>Shop</h3>
                    <h3 className='fw-normal' onClick={()=>navigate("/contact")}>Contact</h3>
                    <h3 className='fw-normal' onClick={()=>navigate("/about")}>About</h3>
                    <h3 className='fw-normal' onClick={()=>navigate("/faq")}>FAQ</h3>
                </div>
            </div>
            <div className='icons'>
                <div className='ps-3 d-flex gap-3 '>
                    <h2><i className="bi bi-person cursur"></i></h2>
                    <h3><i className="bi bi-search cursur" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight"></i></h3>
                    <h3><i className="bi bi-heart cursur"></i></h3>
                    <h3><i className="bi bi-bag cursur"></i></h3>
                </div>
            </div>
        </div>


        {/* <button class="btn btn-close" type="button"   aria-controls="offcanvasTop">Toggle top offcanvas</button> */}

            <div className="offcanvas offcanvas-start" id="offcanvasTop">
            <div className="offcanvas-header">
                <h5 id="offcanvasTopLabel" className='fw-normal'>Pages</h5>
                <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
            </div>
                <div className="offcanvas-body">
                    <div className=' px-5 navbaricons'>
                    <h3  className='fw-normal p-3' onClick={()=>navigate("/")}>Home</h3>
                    <h3 className='fw-normal p-3' onClick={()=>navigate("/shop")}>Shop</h3>
                    <h3 className='fw-normal p-3' onClick={()=>navigate("/contact")}>Contact</h3>
                    <h3 className='fw-normal p-3' onClick={()=>navigate("/about")}>About</h3>
                    <h3 className='fw-normal p-3' onClick={()=>navigate("/faq")}>FAQ</h3>
            </div>
            </div>
            </div>

            <div className="offcanvas offcanvas-end w-100" id="offcanvasRight">
            <div className="offcanvas-header">
                <h5 id="offcanvasRightLabel">Search Product</h5>
                <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
            </div>
            <div className="offcanvas-body">
                <div className='input-group'>
                    <input type="text" className='form-control' onChange={(e) => setInput(e.target.value)} onKeyUp={SearchFun}/>
                    {/* <button className='btn btn-primary'>Search</button> */}
                </div>
                {input.length === 0 ? <p className='text-center text-danger pt-5'>Data Not Found</p> :<div className='row'>
                {filterData.map((value)=>(
                        <div className='col-lg-4 my-3'>
                                <div className='card'>
                                <img src={value.img} alt="" />
                                <div className='card-body'>
                                    <p className='text-secondary p-0 m-0'>{value.title}</p>
                                    <h6 className='fw-normal'>{value.content}</h6>
                                    <p className='text-secondary p-0 m-0'>{value.price}</p>
                                </div>
                            </div>
                        </div>
                    ))} 
                </div>}
                
            </div>
            </div>
            
                {/* wislist */}
            
            
                                   
                        
            

            </>
    )
}

export default Navbar