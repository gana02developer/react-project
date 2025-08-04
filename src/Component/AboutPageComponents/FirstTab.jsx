import React from 'react'

import { Swiper,SwiperSlide} from 'swiper/react'
import { AllData } from '../../assets/asset'
import { Navigation,Autoplay} from 'swiper/modules'


import 'swiper/css'
import 'swiper/css/navigation'

const FirstTab = () => {

    return (
        <>
        <br />
        <div className='row'>
            {AllData.filter((value)=>value.category==="about").map((value,index)=>(
            <div className='col-lg-6' key={index} >
                <div id="aboutTeam1">
                <img src={value.img} />
                </div>
            </div>
            ))}
            {AllData.filter((value)=>value.category==="about").map((value,index)=>(
            <div className='col-lg-6' key={index}>
                    <h1 className='py-4 aboutMainContent'>{value.mainContent}</h1>
                    <p className='py-4 text-secondary aboutContent'>{value.content}</p>
            </div>
        ))}
        </div>
        <br />
        <h1 className="text-center">Meet The Our Team</h1>
        <br />
        <br />
        
            <Swiper
            slidesPerView={4}
            spaceBetween={5}
            modules={[ Navigation,Autoplay]}
            navigation={{nextEl:".aboutNext",prevEl:".aboutPre"}}
            loop={true}
            autoplay={{delay:2000}}
            breakpoints={{
                1440:{
                    slidesPerView:4
                },
                768:{
                    slidesPerView:4
                },
                375:{
                    slidesPerView:2
                },
                320:{
                    slidesPerView:1
                }
            }}
            className='container'
        >
            {AllData.filter((value)=>value.category==="aboutSlide").map((value,index)=>(
            <SwiperSlide key={index} id="aboutTeam2">
                    <img src={value.img} alt=""/>
                    <h4 className='text-center'>{value.name}</h4>
                    <h6 className='text-center text-secondary'>{value.position}</h6>
            </SwiperSlide>
             ))}
        </Swiper>

            <div className='aboutPre'><i className='bi bi-arrow-left'></i></div>
            <div className='aboutNext'><i className='bi bi-arrow-right'></i></div> 
            <br />
        </>
    )
}

export default FirstTab