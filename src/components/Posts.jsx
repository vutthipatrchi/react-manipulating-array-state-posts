function Posts(props) {
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        <div className="post-item">
          <div className="post-header">
            <h2>{props.title}</h2>
            <div className="post-social-media-stats">
              <span className="stats-topic">Likes: </span>
              <span className="post-likes">{props.like}</span>
            </div>
          </div>
          <p className="post-content">
            {props.content}
          </p>
          <div className="post-actions">
            <button className="like-button" onClick={props.onLike}>Like</button>
            <button className="dislike-button" onClick={props.onDislike}>Dislike</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Posts;
