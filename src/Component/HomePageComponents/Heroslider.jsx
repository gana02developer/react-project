import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation,Autoplay } from 'swiper/modules'


import 'swiper/css'
import 'swiper/css/navigation'
// import 'swiper/css/pagination'
import { AllData } from '../../assets/asset'

const Heroslider = () => {

    return (

        <>      
           <br />
            <Swiper
            slidesPerView={1}
            spaceBetween={20}
            modules={[ Navigation,Autoplay]}
            navigation={{nextEl:".nextArrow",prevEl:".preArrow" }}
            loop={true}
            autoplay={{delay:3000}}
            
             >
                
                {AllData.filter(value=>value.category==="herosilde")
                .map((value,index)=>(
                    <SwiperSlide key={index}>
                        <div className={value.img}>
                            <div className='HeroContent'>
                                <h4 className='fw-normal'>{value.content}</h4>
                            <br />
                            <h3>{value.mainContent1}</h3>
                            <h3>{value.mainContent2}</h3>
                            <br />
                            <button className='btn btn-dark text-light p-2'>{value.button}</button>
                            </div>
                        </div>
                    </SwiperSlide>
                )
            )}
            </Swiper>
        
            <div className='preArrow'><i className='bi bi-arrow-left'></i></div>
            <div className='nextArrow'><i className='bi bi-arrow-right'></i></div> 
        <br /><br />
        
        </>
    )
}

export default Heroslider