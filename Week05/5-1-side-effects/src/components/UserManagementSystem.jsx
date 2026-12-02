import { useState, useEffect } from 'react';

const API_BASE = 'https://jsonplaceholder.typicode.com';
const ROLES = ['user', 'editor', 'admin'];
const EMPTY_USER = { name: '', email: '', role: 'user' };

// JSONPlaceholder only has users with ids 1-10 and never saves changes.
// Users created locally get a large id, so we skip the API call for them.
const isRemoteUser = (id) => id <= 10;

const styles = {
  page: { maxWidth: 900, margin: '0 auto', padding: 24, fontFamily: 'system-ui, sans-serif' },
  card: { border: '1px solid #ddd', borderRadius: 8, padding: 16, marginBottom: 24 },
  row: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
  input: { padding: 8, border: '1px solid #bbb', borderRadius: 4, flex: '1 1 160px' },
  button: { padding: '8px 14px', border: 'none', borderRadius: 4, cursor: 'pointer', background: '#2563eb', color: '#fff' },
  buttonGrey: { padding: '8px 14px', border: 'none', borderRadius: 4, cursor: 'pointer', background: '#6b7280', color: '#fff' },
  buttonRed: { padding: '6px 10px', border: 'none', borderRadius: 4, cursor: 'pointer', background: '#dc2626', color: '#fff' },
  buttonSmall: { padding: '6px 10px', border: 'none', borderRadius: 4, cursor: 'pointer', background: '#2563eb', color: '#fff', marginRight: 6 },
  error: { background: '#fee2e2', color: '#991b1b', padding: 12, borderRadius: 6, marginBottom: 16 },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', borderBottom: '2px solid #ddd', padding: 8 },
  td: { borderBottom: '1px solid #eee', padding: 8 },
};

function UserManagementSystem() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState({
    fetch: false,
    create: false,
    update: false,
    delete: false,
  });
  const [error, setError] = useState(null);
  const [newUser, setNewUser] = useState(EMPTY_USER);
  const [editingUser, setEditingUser] = useState(null);

  const setBusy = (key, value) => setLoading((prev) => ({ ...prev, [key]: value }));

  // Generic API call function
  const apiCall = async (endpoint, options = {}) => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  };

  // Read
  const fetchUsers = async () => {
    setBusy('fetch', true);
    setError(null);

    try {
      const data = await apiCall('/users');
      setUsers(data.map((u) => ({ id: u.id, name: u.name, email: u.email, role: 'user' })));
    } catch (err) {
      setError(`Failed to fetch users: ${err.message}`);
    } finally {
      setBusy('fetch', false);
    }
  };

  // Create
  const createUser = async (userData) => {
    setBusy('create', true);
    setError(null);

    try {
      await apiCall('/users', { method: 'POST', body: JSON.stringify(userData) });
      // JSONPlaceholder doesn't persist data, so we add the user to local state
      setUsers((prev) => [...prev, { ...userData, id: Math.max(0, ...prev.map((u) => u.id)) + 1 }]);      setNewUser(EMPTY_USER);
    } catch (err) {
      setError(`Failed to create user: ${err.message}`);
    } finally {
      setBusy('create', false);
    }
  };

  // Update
  const updateUser = async (userId, userData) => {
    setBusy('update', true);
    setError(null);

    try {
      if (isRemoteUser(userId)) {
        await apiCall(`/users/${userId}`, { method: 'PUT', body: JSON.stringify(userData) });
      }
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...userData } : u)));
      setEditingUser(null);
    } catch (err) {
      setError(`Failed to update user: ${err.message}`);
    } finally {
      setBusy('update', false);
    }
  };

  // Delete
  const deleteUser = async (userId) => {
    if (!window.confirm('Delete this user?')) return;

    setBusy('delete', true);
    setError(null);

    try {
      if (isRemoteUser(userId)) {
        await apiCall(`/users/${userId}`, { method: 'DELETE' });
      }
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      if (editingUser && editingUser.id === userId) setEditingUser(null);
    } catch (err) {
      setError(`Failed to delete user: ${err.message}`);
    } finally {
      setBusy('delete', false);
    }
  };

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateSubmit = (e) => {
    e.preventDefault();

    if (!newUser.name.trim() || !newUser.email.trim()) {
      setError('Name and email are required');
      return;
    }

    createUser({ ...newUser, name: newUser.name.trim(), email: newUser.email.trim() });
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();

    if (!editingUser.name.trim() || !editingUser.email.trim()) {
      setError('Name and email are required');
      return;
    }

    updateUser(editingUser.id, editingUser);
  };

  return (
    <div style={styles.page}>
      <h1>User Management <br /> System</h1>

      {error && (
        <div style={styles.error}>
          {error}{' '}
          <button onClick={() => setError(null)} style={{ marginLeft: 8 }}>
            Dismiss
          </button>
        </div>
      )}

      {/* Create form */}
      <form onSubmit={handleCreateSubmit} style={styles.card}>
        <h2>Add user</h2>
        <div style={styles.row}>
          <input
            style={styles.input}
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          />
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />
          <select
            style={styles.input}
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <button type="submit" style={styles.button} disabled={loading.create}>
            {loading.create ? 'Adding...' : 'Add'}
          </button>
        </div>
      </form>

      {/* Edit form */}
      {editingUser && (
        <form onSubmit={handleUpdateSubmit} style={styles.card}>
          <h2>Edit user #{editingUser.id}</h2>
          <div style={styles.row}>
            <input
              style={styles.input}
              placeholder="Name"
              value={editingUser.name}
              onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
            />
            <input
              style={styles.input}
              type="email"
              placeholder="Email"
              value={editingUser.email}
              onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
            />
            <select
              style={styles.input}
              value={editingUser.role}
              onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <button type="submit" style={styles.button} disabled={loading.update}>
              {loading.update ? 'Saving...' : 'Save'}
            </button>
            <button type="button" style={styles.buttonGrey} onClick={() => setEditingUser(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* User list */}
      <div style={styles.card}>
        <div style={{ ...styles.row, justifyContent: 'space-between' }}>
          <h2>Users ({users.length})</h2>
          <button style={styles.buttonGrey} onClick={fetchUsers} disabled={loading.fetch}>
            {loading.fetch ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {loading.fetch && users.length === 0 ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p>No users yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Role</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td style={styles.td}>{user.id}</td>
                  <td style={styles.td}>{user.name}</td>
                  <td style={styles.td}>{user.email}</td>
                  <td style={styles.td}>{user.role}</td>
                  <td style={styles.td}>
                    <button style={styles.buttonSmall} onClick={() => setEditingUser({ ...user })}>
                      Edit
                    </button>
                    <button
                      style={styles.buttonRed}
                      onClick={() => deleteUser(user.id)}
                      disabled={loading.delete}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default UserManagementSystem;