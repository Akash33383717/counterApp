import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";


import img1 from "";
import img2 from "";
import img3 from "";
import img4 from "";
import img5 from "";

export default function App() {
 
  const images = [img1, img2, img3, img4, img5];

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Swiper
        className="w-[90%] max-w-3xl h-[400px] rounded-2xl shadow-lg overflow-hidden"
        spaceBetween={30}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Pagination, Autoplay]}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
