import styles from './LandingSlider2.module.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules'
import {ways} from '../../data.js'


const LandingSlider2 = ({onDataChange}) => {
  const handleClick = (id) => {
    onDataChange(id);
  };
  const slides = ways.map(w => <SwiperSlide onClick={() => handleClick(w.id)} className={styles.swiper_slide} key={w.id}><img src={w.pic} alt="" /></SwiperSlide>)
  return (
      <Swiper
        slidesPerView={3}
        centeredSlides={true}
        spaceBetween={30}
        pagination={true}
        modules={[Pagination]}
        className={styles.swiper}
      >
        {slides}
      </Swiper>
  );
}

export default LandingSlider2