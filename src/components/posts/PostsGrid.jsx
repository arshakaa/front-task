import { Flex } from "@chakra-ui/react";
import PostCard from "./PostCard";

export default function PostsGrid({ posts, onSelect }) {
  return (
    <Flex wrap="wrap" gap="40px" justify="center">
      {posts.map(post => (
        <PostCard key={post.title} post={post} onClick={() => onSelect(post)} />
      ))}
    </Flex>
  );
}
