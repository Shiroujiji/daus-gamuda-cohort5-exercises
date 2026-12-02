// import { useState, useEffect } from 'react';

// function RealTimeClock() {
//   const [time, setTime] = useState(new Date());
//   const [format24Hour, setFormat24Hour] = useState(false);

//   useEffect(() => {
//     // 1. START THE SIDE EFFECT: Tick every 1000ms (1 second)
//     const timer = setInterval(() => {
//       setTime(new Date());
//     }, 1000);

//     // 2. CLEANUP FUNCTION: Turn off the clock when unmounted!
//     return () => {
//       clearInterval(timer);
//     };
//   }, []); // Empty dependency array = run ONCE on mount

//   return (
//     <div style={{
//       border: '2px solid #333',
//       padding: '1rem',
//       borderRadius: '8px',
//       textAlign: 'center',
//       fontFamily: 'monospace'
//     }}>
//       <h2>⏰ Real-Time Clock</h2>
//       <h3>{time.toLocaleTimeString()}</h3>
      
//       {/* Toggle 12h vs 24h format */}
//         <label>
//           <input
//             type="checkbox"
//             checked={format24Hour}
//             onChange={(e) => setFormat24Hour(e.target.checked)}
//           />
//           24-hour format
//         </label>
//     </div>
    
//   );
// }

// export default RealTimeClock;

import { useState, useEffect } from 'react';

function RealTimeClock() {
  // Declare all state variables at the top
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const [format24Hour, setFormat24Hour] = useState(false);

  // Helper functions defined inside so they can see format24Hour
  function formatTime(date) {
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !format24Hour
    };
    return date.toLocaleTimeString('en-US', options);
  }

  function formatDate(date) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Effect 1: Timer interval
  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime(new Date());
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]);

  // Effect 2: Browser tab title
  useEffect(() => {
    document.title = `Clock - ${formatTime(time)}`;

    return () => {
      document.title = 'React App';
    };
  }, [time, format24Hour]);

  return (
    <div className="clock-container" style={{ border: '2px solid #555', padding: '1rem', borderRadius: '8px' }}>
      <div className="date">{formatDate(time)}</div>
      <div className="time" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        {formatTime(time)}
      </div>

      <div className="controls" style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Resume'}
        </button>

        <label>
          <input
            type="checkbox"
            checked={format24Hour}
            onChange={(e) => setFormat24Hour(e.target.checked)}
          />
          24-hour format
        </label>
      </div>

      <div className="status" style={{ marginTop: '0.5rem', fontStyle: 'italic' }}>
        Clock is {isRunning ? 'ticking' : 'paused'}
      </div>
    </div>
  );
}

export default RealTimeClock;