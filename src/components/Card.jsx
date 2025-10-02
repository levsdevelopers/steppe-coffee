import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

export default function Card({ title, text, img }) {
  const [lightboxSrc, setLightboxSrc] = useState("");

  return (
    <>
      <div className="card">
        {img && (
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={10}
            slidesPerView={1}
          >
            {img.map((item, index) => (
              <SwiperSlide key={index}>
                <img
                  src={item.img}
                  alt={title}
                  style={{ cursor: "pointer" }}
                  onClick={() => setLightboxSrc(item.img)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        <div className="card-content">
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div className="lightbox" onClick={() => setLightboxSrc("")}>
          <img
            src={lightboxSrc}
            alt="Full Image"
            style={{ maxWidth: "90%", maxHeight: "90%" }}
          />
        </div>
      )}
    </>
  );
}
