import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";

export default function Lab5PostComments() {
  const { id } = useParams();
  const [post] = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const [comments] = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);

  if (!post || !post.id) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h3 className="mb-3">{post.title}</h3>
      <p className="mb-4">{post.body}</p>
      <ul className="list-group">
        {comments.map((c) => (
          <li key={c.id} className="list-group-item">
            <div className="fw-bold">{c.name}</div>
            <div className="text-muted small">{c.email}</div>
            <div>{c.body}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}


