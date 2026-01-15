export async function fetchPosts() {
    const res = await fetch("https://cloud.codesupply.co/endpoint/react/data.json");
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
  }
  