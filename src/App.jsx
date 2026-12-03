
import { useState, useEffect } from "react";
import PostList from "./components/PostList";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET: Fetch all posts
  const fetchPosts = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // PUT: Edit post title
  const handleEdit = async (id, oldTitle) => {
    const newTitle = prompt("Enter your new title:", oldTitle);

    if (newTitle === null || newTitle.trim() === "") {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTitle.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      const updatedPost = await response.json();

      setPosts((previousPosts) =>
        previousPosts.map((post) =>
          post.id === id
            ? { ...post, title: updatedPost.title }
            : post
        )
      );

      alert("Post updated successfully!");
    } catch (error) {
      console.error("Error updating post:", error);
      alert("Failed to update post!");
    }
  };

  // DELETE: Remove post
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      setPosts((previousPosts) =>
        previousPosts.filter((post) => post.id !== id)
      );

      alert("Post deleted successfully!");
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post!");
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Post Dashboard</h1>
        <p>Manage your posts easily</p>
      </header>

      <div className="post-count">
        Total Posts: {posts.length}
      </div>

      {loading ? (
        <h2 className="loading">Loading posts...</h2>
      ) : posts.length === 0 ? (
        <h2 className="loading">No posts available</h2>
      ) : (
        <PostList
          posts={posts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
