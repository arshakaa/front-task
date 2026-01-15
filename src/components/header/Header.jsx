import {
    Box,
    Img,
    Flex,
    Input,
    InputGroup,
    InputRightElement,
  } from "@chakra-ui/react";
  import { useEffect, useRef, useState } from "react";
  import DesktopMenu from "./DesktopMenu";
  import logo from "../../assets/icons/logo.svg";
  import searchIcon from "../../assets/icons/searchIcon.svg";
  import menuIcon from "../../assets/icons/menuIcon.svg";
  
  export default function Header({ query, onQueryChange, onOpenMenu }) {
    const [hidden, setHidden] = useState(false);
    const lastScroll = useRef(0);
  
    useEffect(() => {
      function onScroll() {
        const current = window.scrollY;
        if (current > lastScroll.current && current > 200) setHidden(true);
        else setHidden(false);
        lastScroll.current = current;
      }
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }, []);
  
    return (
      <>
        <Box maxW="1160px" mx="auto" px="4" mt="1.8rem" mb="1.6rem">
          <Flex
            align="center"
            direction={{ base: "column", md: "row" }}
            position="relative"
            gap={{ base: 4, md: 0 }}
          >
            <Box
              position={{ base: "absolute", md: "static" }}
              left="0"
              top="0"
              display={{ base: "block", md: "none" }}
            >
              <Img
                src={menuIcon}
                cursor="pointer"
                onClick={onOpenMenu}
                mt="0.125rem"
              />
            </Box>
  
            <Box
              position={{ base: "static", md: "absolute" }}
              left="50%"
              transform={{ md: "translateX(-50%)" }}
              textAlign="center"
            >
              <Img src={logo} alt="Logo" />
            </Box>
  
            <Box
              flex="1"
              w="100%"
              display="flex"
              justifyContent={{ base: "center", md: "flex-end" }}
            >
              <InputGroup maxW={{ base: "100%", md: "200px" }}>
                <Input
                  placeholder="Search..."
                  value={query}
                  size="sm"
                  onChange={(e) => onQueryChange(e.target.value)}
                  pr="2.5rem"
                />
                <InputRightElement pointerEvents="none">
                  <Img src={searchIcon} alt="Search" boxSize="1rem" mb="0.3rem" />
                </InputRightElement>
              </InputGroup>
            </Box>
          </Flex>
        </Box>
  
        <Box
          position="sticky"
          top="0"
          zIndex="10"
          bg="white"
          display={{ base: "none", lg: "block" }}
          transition="transform 0.3s ease"
          transform={hidden ? "translateY(-100%)" : "translateY(0)"}
          borderTop="1px solid #E9E9E9"
          borderBottom="1px solid #E9E9E9"
        >
          <DesktopMenu />
        </Box>
      </>
    );
  }
  