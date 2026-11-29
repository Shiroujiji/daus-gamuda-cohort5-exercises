import { useState, useEffect } from 'react';

export function ParanoiaDashboard() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [catFact, setCatFact] = useState('Fetching defense protocol...');
  const [panicLevel, setPanicLevel] = useState(() => {
    return Number(localStorage.getItem('panicLevel')) || 0;
  });

  // 1. Event Listener Effect: Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // 2. Fetch API Effect with AbortController Cleanup
  useEffect(() => {
    const controller = new AbortController();

    async function fetchDistraction() {
      try {
        const response = await fetch('https://catfact.ninja/fact', {
          signal: controller.signal
        });
        const data = await response.json();
        setCatFact(data.fact);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setCatFact('Failed to load cat distraction. Danger remains high!');
        }
      }
    }

    fetchDistraction();

    return () => {
      controller.abort(); // Cancels fetch if unmounted mid-request
    };
  }, [panicLevel]);

  // 3. LocalStorage Persistence Effect
  useEffect(() => {
    localStorage.setItem('panicLevel', panicLevel);
  }, [panicLevel]);

  return (
    <div style={{ border: '2px solid red', padding: '1rem', borderRadius: '8px', background: '#220000', color: '#ffaaaa' }}>
      <h3>🚨 Paranoia System Monitor</h3>
      <p>Cursor Coordinates: X: {mousePos.x} | Y: {mousePos.y}</p>
      <p>Panic Level: <strong>{panicLevel}</strong></p>

      <button 
        onClick={() => setPanicLevel((p) => p + 1)} 
        style={{ padding: '0.5rem 1rem', cursor: 'pointer', background: 'red', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Increase Panic!
      </button>

      <div style={{ marginTop: '1rem', fontStyle: 'italic', background: '#330000', padding: '0.5rem', borderRadius: '4px' }}>
        <strong>Cat Distraction Protocol:</strong> {catFact}
      </div>
    </div>
  );
}