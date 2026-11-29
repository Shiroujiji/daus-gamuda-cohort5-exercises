import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  // 1. GET Request (Runs inside useEffect when component loads)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Error handling from line 15 of screenshot
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // 2. POST Request (Runs when form is submitted)
  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newName, email: newEmail }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const createdUser = await response.json();
      
      // Update UI with the newly created user (giving it a fallback id)
      setUsers((prev) => [...prev, { ...createdUser, id: Date.now() }]);
      setNewName('');
      setNewEmail('');
    } catch (err) {
      alert(`Failed to add user: ${err.message}`);
    }
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ padding: '1rem', maxWidth: '400px', margin: 'auto' }}>
      <h2>User Directory 👥</h2>

      {/* Form to POST new user */}
      <form onSubmit={handleAddUser} style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ display: 'block', marginBottom: '0.5rem', width: '100%', padding: '6px' }}
        />
        <input
          type="email"
          placeholder="Email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          style={{ display: 'block', marginBottom: '0.5rem', width: '100%', padding: '6px' }}
        />
        <button type="submit" className="btn-primary">Add User (POST)</button>
      </form>

      {/* Render list fetched via GET */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user) => (
          <li key={user.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #ddd' }}>
            <strong>{user.name}</strong> — <i>{user.email}</i>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;