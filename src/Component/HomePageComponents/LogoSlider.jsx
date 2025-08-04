import React from 'react'
import { Swiper,SwiperSlide} from 'swiper/react'
import { AllData } from '../../assets/asset'
import { Navigation,Autoplay} from 'swiper/modules'


import 'swiper/css'
import 'swiper/css/navigation'
const LogoSlider = () => {
    
    return (
        <>
        <br /> <br />
        <br /> <br />
        <Swiper
            slidesPerView={5}
            spaceBetween={20}
            modules={[ Navigation,Autoplay]}
            navigation={{nextEl:".logoNext",prevEl:".logoPre"}}
            loop={true}
            autoplay={{delay:2000}}
            breakpoints={{
                1440:{
                    slidesPerView:6
                },
                1024:{
                    slidesPerView:5
                },
                768:{
                    slidesPerView:4
                },
                375:{
                    slidesPerView:3
                },
                320:{
                    slidesPerView:2
                }
            }}
            className='container' 
        >
            {AllData.filter((value)=>value.category==="logo").map((value,index)=>(
            <SwiperSlide key={index} id="logoslide">
                
                    <img src={value.img} alt="" />
               
            </SwiperSlide>
             ))}
        </Swiper>
           
        
            <div className='logoPre'><i className='bi bi-arrow-left'></i></div>
            <div className='logoNext'><i className='bi bi-arrow-right'></i></div> 
            <br /> <br />
            <br /> <br />
        </>
    )
}

export default LogoSlider