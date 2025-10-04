import { Box, Heading } from "@chakra-ui/react";
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import MoviesCard from "../moviescard/moviesCard";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Movies = () => {
  return (
    <Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        fontSize={"30px"}
        cursor={"pointer"}
        marginBottom={10}
      >
        <Heading fontSize={"45px"}>Kinolar</Heading>
        <FaArrowRight />
      </Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        gap={2}
        flexWrap={"wrap"}
      >
        <Swiper
          spaceBetween={30}
          centeredSlides={false}
          slidesPerView={3}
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
          <SwiperSlide >
            <MoviesCard />
          </SwiperSlide>
          <SwiperSlide>
            <MoviesCard />
          </SwiperSlide>
          <SwiperSlide>
            <MoviesCard />
          </SwiperSlide>
          <SwiperSlide>
            <MoviesCard />
          </SwiperSlide>
        </Swiper>
      </Box>
    </Box>
  );
};

export default Movies;
