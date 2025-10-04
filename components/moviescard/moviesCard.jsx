import {
  Box,
  Button,
  ButtonGroup,
  Divider,
  Heading,
  Stack,
  Text,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
} from "@chakra-ui/react";
import React from "react";
import { Badge } from "@chakra-ui/react";

function MoviesCard() {
  return (
    <Box >
      <Card  bg={"rgba(0, 1, 15, 1)"} color={"white"}>
        <CardBody>
          <Box position={"relative"}>
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
              alt="Green double couch with wooden legs"
              borderRadius="lg"
            />
            <Badge position={"absolute"} top={2} right={2} bg={"#3182CE"} fontSize={"14px"} color={"white"}>
              Default
            </Badge>
          </Box>
          <Stack mt="6" spacing="3">
            <Heading size="md">Living room Sofa</Heading>
            <Text>
              This sofa is perfect for modern tropical spaces, baroque inspired
              spaces, earthy toned spaces and for people who love a chic design
              with a sprinkle of vintage design.
            </Text>
          </Stack>
        </CardBody>
        <Divider />
        <CardFooter bg={"rgba(0, 1, 15, 1)"}>
          <Button width={"100%"} variant="solid" colorScheme="blue">
            Ko'rish
          </Button>
        </CardFooter>
      </Card>
    </Box>
  );
}

export default MoviesCard;
