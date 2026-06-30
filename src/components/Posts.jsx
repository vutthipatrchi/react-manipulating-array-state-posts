import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [posts, setPosts] = useState(postData);
  const [dislikedPostIds, setDislikedPostIds] = useState([]);

  const updateLikes = (postId, amount) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? { ...post, likes: Math.max(0, post.likes + amount) }
          : post
      )
    );
  };

  const dislikePost = (postId) => {
    if (dislikedPostIds.includes(postId)) {
      return;
    }

    updateLikes(postId, -1);
    setDislikedPostIds((currentPostIds) => [...currentPostIds, postId]);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {posts.map((post) => (
          <div className="post-item" key={post.id}>
            <div className="post-header">
              <h2>Post Title #{post.id}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>
            <p className="post-content">{post.content}</p>
            <div className="post-actions">
              <button
                className="like-button"
                onClick={() => updateLikes(post.id, 1)}
              >
                Like
              </button>
              <button
                className="dislike-button"
                onClick={() => dislikePost(post.id)}
              >
                Dislike
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
