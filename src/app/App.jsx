import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import PostsPage from "../pages/PostsPage";

export default function App() {
  const [query, setQuery] = useState("");

  return (
    <MainLayout query={query} onQueryChange={setQuery}>
      <PostsPage query={query} />
    </MainLayout>
  );
}
