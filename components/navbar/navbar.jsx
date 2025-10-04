import {
  Box,
  Button,
  Heading,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { FaBars } from "react-icons/fa";

const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box bg={"rgba(0, 1, 15, 1)"} w={"100%"} h={"80px"}>
      <Box
        className="wrapper"
        display={"flex"}
        justifyContent={"space-between"}
        minH={"100%"}
        alignItems={"center"}
      >
        <Box>
          <Link href={"/"}>
            <Heading>BEKMOVIE</Heading>
          </Link>
        </Box>

        <Box display={{ base: "none", md: "block" }}>
          <Box display={"flex"} alignItems={"center"} gap={5} fontSize={"20px"}>
            <Link href={"#"}>Bosh sahifa</Link>
            <Link href={"#"}>Kinolar</Link>
            <Link href={"#"}>Seriallar</Link>
            <Link href={"#"}>Multfilmlar</Link>
          </Box>
        </Box>

        <Box display={{ base: "none", md: "block" }}>
          <Box display={"flex"} alignItems={"center"} gap={5}>
            <Button>Kirish</Button>
            <Button variant={"outline"} color={"white"}>
              Ro'yxatdan o'tish
            </Button>
          </Box>
        </Box>

        <Box
          fontSize={"33px"}
          cursor={"pointer"}
          display={{ base: "block", md: "none" }}
          onClick={onOpen}
        >
          <FaBars />
        </Box>

        <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
          <DrawerOverlay />
          <DrawerContent background={"rgba(0, 1, 15, 0.97)"}>
            <DrawerCloseButton />
            <DrawerHeader>Menu</DrawerHeader>
            <Box padding={"10px 30px"}>
              <Link href="#">Bosh sahifa</Link> <br />
              <Link href="#">Kinolar</Link> <br />
              <Link href="#">Seriallar</Link> <br />
              <Link href="#">Multfilmlar</Link>
            </Box>
            <Box
              padding={"10px 30px"}
              display={"flex"}
              alignItems={"center"}
              gap={"10px"}
              fontSize={"2px"}
            >
              <Button>Kirish</Button>
              <Button>Ro'yxatdan o'tish</Button>
            </Box>
          </DrawerContent>
        </Drawer>
      </Box>
    </Box>
  );
};

export default Navbar;
