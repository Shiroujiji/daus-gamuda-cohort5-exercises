import { useState } from "react";
import { AlienChat } from "./components/AlienChat";
import { ParanoiaDashboard } from "./components/ParanoiaDashboard";
import { TestEffect } from "./components/TestEffect";
import RealTimeClock from "./components/RealTimeClock";
import UserList from "./components/HTTP-UserList";
import UserManagementSystem from "./components/UserManagementSystem";
import NewsAggregator from "./components/NewsAggregator";

function App() {
  const [showAlien, setShowAlien] = useState(true);
  const [showDashboard, setShowDashboard] = useState(true);
  const [showClock, setShowClock] = useState(true); // 2. Add state to toggle the clock

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h1>🧪 useEffect Wacky Lab</h1>

      <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}>
        <button onClick={() => setShowClock((prev) => !prev)}>
          Toggle Clock (Test Cleanup)
        </button>
        <button onClick={() => setShowAlien((prev) => !prev)}>
          Toggle Alien Chat (Unmount/Cleanup)
        </button>
        <button onClick={() => setShowDashboard((prev) => !prev)}>
          Toggle Monitor (Unmount/Cleanup)
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {showClock && <RealTimeClock />}
        {/* {showAlien && <AlienChat />} */}
        {showDashboard && <ParanoiaDashboard />}


        <TestEffect />
        // 4. HTTP User List and Management
        <UserList />
        <UserManagementSystem />
        <NewsAggregator />
      </div>
    </div>
  );
}

export default App;
