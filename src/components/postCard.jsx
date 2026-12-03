
function PostCard({ post, onEdit, onDelete }) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <div className="post-actions">
        <button
          className="edit-btn"
          onClick={() => onEdit(post.id, post.title)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(post.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;
