// function Button() {
//   const handleClick = (event) => {
//     console.log('--- BUTTON CLICK EVENT ---');
//     console.log('SyntheticEvent:', event);
//     console.log('Native Event:', event.nativeEvent);
//     console.log('Event type:', event.type);
//     console.log('Target element:', event.target);
//   };

//   return (
//     <button className="btn-primary" onClick={handleClick}>
//       Test Synthetic Click
//     </button>
//   );
// }

// export default Button;





// function Button() {
//   // Simple handler that checks if a custom parameter was passed
//   const handleClick = (param) => {
//     if (param && typeof param === 'string') {
//       console.log('--- BUTTON CLICKED WITH PARAMETER ---');
//       console.log('Custom argument:', param);
//     } else {
//       console.log('--- BUTTON CLICKED (Standard Reference) ---');
//       console.log('Synthetic Event:', param); // In standard style, the 1st argument is the event!
//     }
//   };

//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//       {/* 1. Inline arrow function */}
//       <button className="btn-primary" onClick={() => console.log('1. Inline Arrow Clicked')}>
//         1. Inline Arrow Function
//       </button>

//       {/* 2. Function reference (Most common) */}
//       <button className="btn-primary" onClick={handleClick}>
//         2. Function Reference
//       </button>

//       {/* 3. Inline function with custom parameter */}
//       <button className="btn-primary" onClick={() => handleClick('Passed from button #3!')}>
//         3. Inline with Parameters
//       </button>

//       {/* 4. Bound method (Old Class Component style) */}
//       <button className="btn-primary" onClick={handleClick.bind(this)}>
//         4. Bound Method (.bind)
//       </button>
//     </div>
//   );
// }

// export default Button;






import { useState } from 'react';

function Button() {
  // State holds data that changes on screen
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p style={{ color: '#38bdf8', fontWeight: 'bold' }}>
        Current Count: {count}
      </p>

      {/* CAUSE: Click button -> EFFECT: UI updates number on screen */}
     <button className="btn-primary" onClick={() => setCount(count + 1)}>
        Cause: Click Me | Effect: Add 1
      </button>

      {/* CAUSE: Click button | EFFECT: Reset state back to 0 */}
      <button className="btn-primary" onClick={() => setCount(0)}>
        Cause: Reset | Effect: Set to 0
      </button>
    </div>
  );
}

export default Button;