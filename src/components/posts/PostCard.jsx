import { Box, Image, Text, Flex } from "@chakra-ui/react";

export default function PostCard({ post, onClick }) {
  const {
    img,
    img_2x,
    title,
    text,
    tags,
    autor,
    date,
    views
  } = post || {};

  return (
    <Box
      onClick={onClick}
      cursor="pointer"
      w="full"
      maxW="360px"
      overflow="hidden"
    >
      <Image
        src={img}
        srcSet={`${img_2x} 2x`}
        alt={title}
        w="100%"
        h="230px"
        objectFit="cover"
      />
      <Text
        py="1rem"
        fontSize="xs"
        fontWeight="700"
        lineHeight="0.813rem"
        color="#EB0028"
      >
        {tags}
      </Text>
      <Text
        pb="1rem"
        fontSize="2xl"
        fontWeight="700"
        lineHeight="1.875rem"
        color="black"
      >
        {title}
      </Text>
      <Flex fontSize="xss" pb="1rem" align="center">
        <Text
          fontWeight="500"
          lineHeight="0.75rem"
          color="black"
        >
          {autor}
        </Text>
        <Box
          w="3px"
          h="3px"
          mx="0.313rem"
          mb="0.063rem"
          borderRadius="full"
          bg="#D7D7D7"
        />
        <Text
          fontWeight="400"
          lineHeight="0.75rem"
          color="#9B9B9B"
        >
          {date}
        </Text>
        <Box
          w="3px"
          h="3px"
          mx="0.313rem"
          mb="0.063rem"
          borderRadius="full"
          bg="#D7D7D7"
        />
        <Text
          fontWeight="400"
          lineHeight="0.75rem"
          color="#9B9B9B"
        >
          {`${views} Views`}
        </Text>
      </Flex>
      <Text
        fontSize="sm"
        fontWeight="400"
        lineHeight="1.25rem"
        color="#929292"
        noOfLines={3}
      >
        {text}
      </Text>
    </Box>
  );
}
