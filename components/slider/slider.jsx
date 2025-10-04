import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay, Pagination, Navigation } from "swiper/modules";

function Slider() {
  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img
            src="https://img.ex.co/image/upload/ar_1.7777777777777777,c_crop/q_auto:good,f_auto,fl_lossy,w_640,c_limit,dpr_2.5/v1701172817/onsfgbykrbidekxy00lh.jpg"
            alt="slider image"
            width={640}
            height={360}
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://oqshom.ru/wp-content/uploads/2025/05/Laylaklar-Multfilm-Ozbek-tilida.jpg"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
            <img src="https://i.ytimg.com/vi/xmXzm2FMtyU/maxresdefault.jpg" alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src="https://i.ytimg.com/vi/vw195VPnSd4/maxresdefault.jpg" alt="" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}

export default Slider;
