import React from 'react'
import { Swiper,SwiperSlide} from 'swiper/react'
import { AllData } from '../../assets/asset'
import { Navigation,Autoplay} from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'

const BlogsInsight = () => {
  return (
    <>
    <div className='p-1 text-center text-secondary'>LATEST POST</div>
    <div className='p-2 text-center'><h1>Blog & Insights</h1></div>
    

        <Swiper
        slidesPerView={3}
        spaceBetween={20}
        modules={[Autoplay,Navigation]}
        navigation={{nextEl:".blogNext",prevEl:".blogPre"}}
        loop={true}
        autoplay={{delay:3000}}
        className='container my-5'
        >
          {AllData.filter((value)=>value.category==="blog").map((value,index)=>(
              <SwiperSlide key={index} >
                <div className='blogImgHover'>
                  <img src={value.img} className='blogImg' height="300px" width="380px"/>
                </div>
                <p>{value.date}</p>
                <h4>{value.content}</h4>

              </SwiperSlide>
          ))}    
        </Swiper>
        <div className='blogPre'><i className='bi bi-arrow-left'></i></div>
        <div className='blogNext'><i className='bi bi-arrow-right'></i></div>
    
    </>
  )
}

export default BlogsInsight