import { useState } from "react";
import postsData from "./data/posts.json";
import PostCard from "./components/PostCard";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = postsData.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h1>React Blog UI</h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter Dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>All</option>
        <option>Places</option>
        <option>Food</option>
        <option>Activities</option>
        <option>Shopping</option>
      </select>

      {/* Blog Posts */}
      <div className="posts">
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
