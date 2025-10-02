import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import SlideImg from "../img/web1.jpg";
import styles from "./SliderWeb.module.css";

export default function SliderWeb() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const slides = [SlideImg, SlideImg, SlideImg, SlideImg];

  useEffect(() => {
    if (
      swiperRef.current &&
      swiperRef.current.params &&
      swiperRef.current.navigation
    ) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;

      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <div>
      <Swiper
        modules={[Navigation, EffectCoverflow]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        initialSlide={1}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className={styles.slider}
      >
        {slides.map((src, index) => (
          <SwiperSlide key={index} className={styles.slide}>
            <img src={src} alt={`slide-${index}`} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.controls}>
        <div
          className={`${styles.button} swiper-button-prev`}
          ref={prevRef}
        ></div>
        <div
          className={`${styles.button} swiper-button-next`}
          ref={nextRef}
        ></div>
      </div>
    </div>
  );
}
