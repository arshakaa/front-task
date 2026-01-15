import { useMemo, useState } from "react";
import { Box, Spinner, Center, Text } from "@chakra-ui/react";
import { usePosts } from "../hooks/usePosts";
import PostsGrid from "../components/posts/PostsGrid";
import PostModal from "../components/posts/PostModal";

export default function PostsPage({ query }) {
  const { posts, loading, error } = usePosts();
  const [selectedPost, setSelectedPost] = useState(null);

  const filtered = useMemo(() => {
    return posts.filter(p =>
      (p.title + p.text).toLowerCase().includes(query.toLowerCase())
    );
  }, [posts, query]);

  if (loading)
    return (
      <Center h="60vh">
        <Spinner size="xl" />
      </Center>
    );

  if (error)
    return (
      <Center h="60vh">
        <Text color="red.500">Error: {error}</Text>
      </Center>
    );

  if (!posts.length)
    return (
      <Center h="60vh">
        <Text>No posts available.</Text>
      </Center>
    );

  if (!filtered.length)
    return (
      <Center h="60vh">
        <Text>No posts match your search.</Text>
      </Center>
    );

  return (
    <Box mt="3rem" maxW="1160px" mx="auto" mb="3rem" px={{base: "5", sm: "0"}}>
      <PostsGrid posts={filtered} onSelect={setSelectedPost} />
      <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </Box>
  );
}
