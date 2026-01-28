"use client"; // Swiper client-side library hai
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ReactNode, useEffect, useState } from 'react';
import Card from '../card/Card';
import styles from "./slider.module.scss"
// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { CircularProgress } from '@mui/material';

interface SliderProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  breakpoints?: { [key: number]: { slidesPerView: number } };
}

const Slider = <T,>({ items, renderItem, breakpoints }: SliderProps<T>) => {

  const [mount, setMount] = useState(false)

  useEffect(() => {
    if(!mount) setMount(true)
  }, []);

  if(!mount) return <div className={styles.loadingContainer}><CircularProgress disableShrink /></div>

  return (
    <>
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        breakpoints={breakpoints || {
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className={styles.swiperContainer}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <Card />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Slider;