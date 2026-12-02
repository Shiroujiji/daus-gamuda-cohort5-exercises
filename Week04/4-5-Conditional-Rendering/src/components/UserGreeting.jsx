import { useState } from 'react';

function UserGreeting() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const user = { name: 'Omelet' };

  if (isLoggedIn) {
    return (
      <div style={{ textAlign: 'center', padding: '10px' }}>
        <h4 style={{ color: '#4ade80', marginBottom: '0.5rem' }}>
          Welcome back, {user.name}!
        </h4>
        <button
          onClick={() => setIsLoggedIn(false)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Log Out
        </button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', padding: '10px' }}>
      <h4 style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>
        Please log in to continue.
      </h4>
      <button
        onClick={() => setIsLoggedIn(true)}
        style={{
          padding: '8px 16px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Log In
      </button>
    </div>
  );
}

export default UserGreeting;