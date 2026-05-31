function PostCard({ post }) {
  return (
    <div className="card">
      <h2>{post.title}</h2>

      {Array.isArray(post.content) ? (
        <ul>
          {post.content.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{post.content}</p>
      )}

      <span>{post.category}</span>
    </div>
  );
}

export default PostCard;