import { Box, Flex, Link, VStack, Icon } from "@chakra-ui/react";
import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { menuItems } from "../../data/menuItems";

export default function DesktopMenu() {
  return (
    <Flex
      as="nav"
      justify="center"
      align="center"
      bg="white"
      px="4"
      gap="8"
      fontWeight="bold"
    >
      {menuItems.map((item) => (
        <Box
          key={item.label}
          position="relative"
          role="group"
          _hover={{ cursor: "pointer" }}
        >
          <Flex align="center" gap="0">
            <Link
              href={item.link}
              fontSize="md"
              fontWeight="500"
              py="5"
              color="black"
              lineHeight="1rem"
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
                _groupHover={{ transform: "rotate(180deg)" }}
              />
            )}
          </Flex>

          {item.submenu && (
            <VStack
                position="absolute"
                top="56px"
                bg="white"
                shadow="md"
                display="none"
                minW="176px"
                px="4"
                py="2"
                gap="0"
                fontSize="xs"
                fontWeight="400"
                _groupHover={{ display: "flex" }}
                border="1px solid #E9E9E9"
                zIndex="20"
            >
                {item.submenu.map((sub) => (
                <Flex
                    key={sub.label}
                    w="full"
                    align="center"
                    justify="space-between"
                    borderBottom="1px solid #E9E9E9"
                    _last={{ borderBottom: "none" }}
                    transition="all 0.2s ease"
                    _hover={{ color: "#969696" }}
                >
                    <Link
                    href={sub.link}
                    py="2"
                    textDecoration="none"
                    transition="transform 0.2s ease"
                    _hover={{
                        transform: "translateX(8px)",
                        textDecoration: "none",
                    }}
                    flex="1"
                    >
                    {sub.label}
                    </Link>
                    <Icon as={ChevronRightIcon} w={4} h={4} />
                </Flex>
                ))}
            </VStack>
            )}
        </Box>
      ))}
    </Flex>
  );
}
