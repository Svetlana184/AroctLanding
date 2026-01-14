import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import sl1 from '../../assets/slider1.png'
import sl2 from '../../assets/slider2.png'

import styles from './LandingSlider.module.scss'


const LandingSlider = () => {
  return (
    <>
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        modules={[EffectCoverflow]}
        className={styles.swiper}
      >
        <SwiperSlide className={styles.swiper_slide}>
          <img src={sl1} />
        </SwiperSlide>
        <SwiperSlide className={styles.swiper_slide}>
          <img src={sl2} />
        </SwiperSlide>
        <SwiperSlide className={styles.swiper_slide}>
          <img src={sl1} />
        </SwiperSlide>
        <SwiperSlide className={styles.swiper_slide}>
          <img src={sl2} />
        </SwiperSlide>
        <SwiperSlide className={styles.swiper_slide}>
          <img src={sl1} />
        </SwiperSlide>
      </Swiper>
    </>
  )
}

export default LandingSlider