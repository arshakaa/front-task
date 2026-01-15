import { useEffect, useState } from "react";
import { fetchPosts } from "../services/postsApi";

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    fetchPosts()
      .then(data => active && setPosts(data))
      .catch(e => active && setError(e.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  return { posts, loading, error };
}
