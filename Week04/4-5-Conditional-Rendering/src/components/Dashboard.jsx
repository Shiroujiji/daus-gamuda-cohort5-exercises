import { useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

function Dashboard() {
  // List of usernames to pick from
  const availableUsers = ["Aunty Kat", "Omelet", "Uncle Bobo", "Code Ninja"];

  // Replace your old "const userName = 'Aunty Kat';" line with this state line:
  const [userName, setUserName] = useState("Aunty Kat");
  // State variables to control the UI conditionally
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(true);
  const [hasNotifications, setHasNotifications] = useState(false);

  // Early return if logged out
  // Early return if logged out (Login View)
  if (!isLoggedIn) {
    return (
      <div className="dashboard-container">
        <h2>Dashboard</h2>
        <p>Login Aunty jangan nda login.</p>

        {/* Pick User on Login Screen */}
        <div style={{ margin: "1rem 0" }}>
          <label htmlFor="login-user-select" style={{ marginRight: "0.5rem" }}>
            Select Account:{" "}
          </label>
          <select
            id="login-user-select"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: "4px" }}
          >
            {availableUsers.map((user, index) => (
              <option key={index} value={user}>
                {user}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-primary" onClick={() => {
          setIsLoading(true);
          setTimeout(() => {
            setIsLoggedIn(true);
            setIsLoading(false);
          }, 1000);
        }}>
          Log In as {userName}
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="card text-center">
        <h2>Dashboard</h2>

        {/* PASTE YOUR LINK IN THE src ATTRIBUTE BELOW */}
        <DotLottieReact
          src="https://lottie.host/32fc6b9b-276f-41f6-908b-7cb96fd91dbb/AuJHUIXO5Q.json"
          loop
          autoplay
          style={{ width: "150px", height: "150px", margin: "0 auto" }}
        />

        <p>Loading...</p>
      </div>
    );
  }
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      {/* Account Switcher Dropdown */}
      {/* <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="user-select" style={{ marginRight: "0.5rem" }}>
          Switch User:{" "}
        </label>
        <select
          id="user-select"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          style={{ padding: "4px 8px", borderRadius: "4px" }}
        >
          {availableUsers.map((user, index) => (
            <option key={index} value={user}>
              {user}
            </option>
          ))}
        </select>
      </div> */}

      {/* Top Header Section */}
      <div className="dashboard-header">
        <div className="user-profile">
          <span className="avatar">👤</span>
          <span>Welcome, {userName}</span>
        </div>
        <button className="btn-logout" onClick={() => setIsLoggedIn(false)}>
          Logout
        </button>
      </div>

      {/* Main Greeting */}
      <h2>Welcome to your dashboard, {userName}!</h2>

      {/* Conditional Admin Controls Section (rendered with &&) */}
      {isAdmin && (
        <div className="admin-section">
          <h3>Admin Controls</h3>
          <div className="admin-buttons">
            <button className="btn-admin">Manage Users</button>
            <button className="btn-admin">View Analytics</button>
            <button className="btn-admin">System Settings</button>
          </div>
        </div>
      )}

      {/* Conditional Notification Section (Ternary Operator) */}
      <div className="notifications-section">
        {hasNotifications ? (
          <p className="notif-active">You have unread notifications!</p>
        ) : (
          <p className="notif-empty">No new notifications</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
