import { VStack, Flex, Link, Text, Icon, Box } from "@chakra-ui/react";
import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { useState } from "react";
import { menuItems } from "../../data/menuItems";

export default function MobileMenu({ onClose }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <VStack align="stretch" spacing="0" w="full">
      {menuItems.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <Box key={item.label} borderBottom="1px solid #E9E9E9">
            <Flex
              align="center"
              py="4"
              px="2"
              cursor="pointer"
              onClick={() => (item.submenu ? toggle(index) : onClose())}
            >
              <Link
                fontSize="md"
                fontWeight="500"
                textDecoration="none"
                _hover={{ textDecoration: "none" }}
              >
                {item.label}
              </Link>

              {item.submenu && (
                <Icon
                  as={ChevronDownIcon}
                  w={5}
                  h={5}
                  transition="transform 0.3s"
                  transform={isOpen ? "rotate(180deg)" : "rotate(0deg)"}
                />
              )}
            </Flex>

            {item.submenu && isOpen && (
              <VStack align="stretch" px="4" pb="3" spacing="0">
                {item.submenu.map((sub) => (
                  <Flex
                    key={sub.label}
                    align="center"
                    justify="space-between"
                    py="2"
                    borderBottom="1px solid #E9E9E9"
                    _last={{ borderBottom: "none" }}
                    color="gray.600"
                    onClick={onClose}
                  >
                    <Text
                      fontSize="sm"
                      transition="transform 0.2s ease"
                      _hover={{ transform: "translateX(8px)" }}
                    >
                      {sub.label}
                    </Text>
                    <Icon as={ChevronRightIcon} w={4} h={4} />
                  </Flex>
                ))}
              </VStack>
            )}
          </Box>
        );
      })}
    </VStack>
  );
}
