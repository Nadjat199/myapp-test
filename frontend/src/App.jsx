import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/api/users`);
      if (!response.ok) throw new Error("Impossible de charger les utilisateurs");
      setUsers(await response.json());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const createUser = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email })
      });

      if (!response.ok) throw new Error("Erreur lors de la création");

      setName("");
      setEmail("");
      await loadUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/users/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error("Erreur lors de la suppression");

      await loadUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>My 3-Tier Application</h1>
        <p>React + Spring Boot + PostgreSQL</p>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="card">
        <h2>Add User</h2>

        <form onSubmit={createUser}>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add User"}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Users ({users.length})</h2>

        {users.length === 0 && <p>No users found.</p>}

        {users.map((user) => (
          <div className="user" key={user.id}>
            <div>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>

            <button onClick={() => deleteUser(user.id)}>
              Delete
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
