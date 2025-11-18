import { useEffect, useMemo, useReducer } from "react";
import { Link } from "react-router-dom";
import useFetch from "../data/useFetch";
import Dropdown from 'react-bootstrap/Dropdown';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

function TableHeader({ label, onChange }) {
  return (
    <th>
      <Dropdown as={ButtonGroup} onSelect={(ek) => onChange(ek)}>
        <Dropdown.Toggle variant="outline-success" size="sm">
          {label}
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item eventKey="asc">Ascending order</Dropdown.Item>
          <Dropdown.Item eventKey="desc">Descending order</Dropdown.Item>
          <Dropdown.Item eventKey="natural">Natural order</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </th>
  );
}

function tableDataReducer(state, action) {
  switch (action.type) {
    case "sort:user": {
      if (action.order === "natural") return action.original;
      const sorted = [...state].sort((a, b) => a.user.name.localeCompare(b.user.name));
      return action.order === "asc" ? sorted : sorted.reverse();
    }
    case "sort:title": {
      if (action.order === "natural") return action.original;
      const sorted = [...state].sort((a, b) => a.post.title.localeCompare(b.post.title));
      return action.order === "asc" ? sorted : sorted.reverse();
    }
    case "sort:comments": {
      if (action.order === "natural") return action.original;
      const sorted = [...state].sort((a, b) => a.comments.length - b.comments.length);
      return action.order === "asc" ? sorted : sorted.reverse();
    }
    case "reset":
      return action.original;
    default:
      return state;
  }
}

export default function Lab05() {
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");
  const [comments] = useFetch("https://jsonplaceholder.typicode.com/comments");

  const initialTableData = useMemo(() =>
    posts.map((p) => ({
      user: users.find((u) => u.id === p.userId) || {},
      post: p,
      comments: comments.filter((c) => c.postId === p.id),
    })), [posts, users, comments]);

  const [tableData, dispatch] = useReducer(tableDataReducer, []);

  // Sync reducer state whenever fetched data changes
  useEffect(() => {
    if (initialTableData.length) {
      dispatch({ type: "reset", original: initialTableData });
    }
  }, [initialTableData]);

  return (
    <div className="container mt-4">
      <h2>Lab 5</h2>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <TableHeader label="User" onChange={(order) => dispatch({ type: "sort:user", order, original: initialTableData })} />
              <TableHeader label="Post title" onChange={(order) => dispatch({ type: "sort:title", order, original: initialTableData })} />
              <TableHeader label="Comments count" onChange={(order) => dispatch({ type: "sort:comments", order, original: initialTableData })} />
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr key={row.post.id}>
                <td>
                  <Link to={`/lab5/users/${row.user.id}`}>{row.user.name}</Link>
                </td>
                <td>
                  <details>
                    <summary>{row.post.title}</summary>
                    <div className="mt-2">{row.post.body}</div>
                  </details>
                </td>
                <td>
                  <Link to={`/lab5/posts/${row.post.id}/comments`}>{row.comments.length}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


