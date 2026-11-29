import { useState, useEffect, useRef } from "react";

export function AlienChat() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Gleep glop! Signal established.", sender: "Alien" },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const chatEndRef = useRef(null);

  // 1. Listen for browser online/offline events
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // 2. Timer effect to receive incoming alien messages
  useEffect(() => {
    if (!isOnline) return;

    const alienPhrases = [
      "Zorp! Do you earthlings really eat fried poultry?",
      "Sending extra cosmic radiation your way...",
      "Your JavaScript syntax is amusing to Alpha Centauri.",
      "Beep boop. We are observing your console logs.",
      "Is React just JSX or a state of mind?",
      "Your Mom Green!",
      "Your Mom Green!",
      "Your Mom Green!",
      "Your Mom Green!",
      "Your Mom Green!",
      "Your Mom Green!",
      "Your Mom Green!",
      "Your Mom Green!",
      "Our scientists still can't parse why CSS centering requires flexbox.",
      "Warning: Solar flare incoming, or maybe your Wi-Fi is just dropping.",
      "We probed your local storage and found zero space dust.",
      "Why use `useState` when you can manipulate quantum entanglements?",
      "Your `useEffect` hook has been intercepted by Sector 9.",
      "Greetings from Andromeda! Please stop sending us spam emails.",
      "Is it true your species uses 100% of memory just to open 3 Chrome tabs?",
      "AbortController triggered! You can't run from the mothership.",
    ];

    const interval = setInterval(() => {
      setIsTyping(true);

      const typingTimer = setTimeout(() => {
        const randomPhrase =
          alienPhrases[Math.floor(Math.random() * alienPhrases.length)];
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), text: randomPhrase, sender: "Alien" },
        ]);
        setIsTyping(false);
      }, 1500);

      return () => clearTimeout(typingTimer);
    }, 4000);

    return () => clearInterval(interval);
  }, [isOnline]);

  // 3. Auto-scroll effect whenever messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div
      style={{
        border: "2px dashed #00ffcc",
        padding: "1rem",
        borderRadius: "8px",
        background: "#121212",
        color: "#00ffcc",
      }}
    >
      <h3>👽 Intergalactic Chat Room</h3>
      <p>Status: {isOnline ? "🟢 Connected to UFO" : "🔴 Signal Lost"}</p>

      <div
        style={{
          height: "180px",
          overflowY: "auto",
          background: "#1e1e1e",
          padding: "0.5rem",
          borderRadius: "4px",
        }}
      >
        {messages.map((m) => (
          <div key={m.id} style={{ marginBottom: "0.5rem" }}>
            <strong>{m.sender}:</strong> {m.text}
          </div>
        ))}
        {isTyping && (
          <div>
            <em>Alien is typing... 🛸</em>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
    </div>
  );
}
