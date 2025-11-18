import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";

export default function Lab5User() {
  const { id } = useParams();
  const [user] = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  if (!user || !user.id) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h3>User #{user.id}: {user.name}</h3>
      <pre className="bg-light p-3 border rounded">{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}


