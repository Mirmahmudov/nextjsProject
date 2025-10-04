import Movies from "@/components/movies/movies";
import Navbar from "@/components/navbar/navbar";
import Slider from "@/components/slider/slider";
import { Box } from "@chakra-ui/react";
import React from "react";

function index() {
  return (
    <Box>
      <Box>
        <Navbar />
      </Box>
      <Box>
        <Slider />
      </Box>
      <Box className="wrapper" minHeight={"100vh"} p={10}>
        <Movies />
      </Box>
    </Box>
  );
}

export default index;
