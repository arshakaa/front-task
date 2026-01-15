import {
    Drawer,
    DrawerOverlay,
    DrawerContent,
    DrawerBody,
    Flex,
    Img,
    Box,
  } from "@chakra-ui/react";
  import MobileMenu from "./MobileMenu";
  import logo from "../../assets/icons/logo.svg";
  import menuCloseIcon from "../../assets/icons/menuCloseIcon.svg";
  
  export default function MobileMenuDrawer({ isOpen, onClose }) {
    return (
      <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent maxW="320px">
          <Flex
            align="center"
            justify="center"
            position="relative"
            px="4"
            pt="2rem"
            pb="1.563rem"
            borderBottom="1px solid #E9E9E9"
          >
            <Img src={logo} alt="Logo" />
            <Box position="absolute" right="1rem" cursor="pointer" onClick={onClose}>
              <Img src={menuCloseIcon} alt="Close menu" />
            </Box>
          </Flex>
  
          <DrawerBody mt="4">
            <MobileMenu onClose={onClose} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    );
  }
  