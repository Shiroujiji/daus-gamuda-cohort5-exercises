// LINE 1: Import the `useState` hook from React. 
// This gives our component a "memory" so it can track numbers typed into the boxes.
import { useState } from 'react';

// LINE 4: Define our main function component named TempConverter.
function TempConverter() {
  
  // LINE 6: Create a state variable `celsius` initialized to an empty string `''`.
  // `setCelsius` is the updater function we use whenever Celsius changes.
  const [celsius, setCelsius] = useState('');
  
  // LINE 9: Create a state variable `fahrenheit` initialized to an empty string `''`.
  // `setFahrenheit` is the updater function we use whenever Fahrenheit changes.
  const [fahrenheit, setFahrenheit] = useState('');

  // LINE 12: Function that runs every time you type inside the Celsius input box.
  // `e` stands for "event" (the typing event in the browser).
  const handleCelsiusChange = (e) => {
    
    // LINE 15: Read the exact text/number currently inside the Celsius input box.
    const value = e.target.value;
    
    // LINE 16: Update our `celsius` state immediately so the input box shows what was typed.
    setCelsius(value);

    // LINE 18: If the user backspaces and clears the box completely...
    if (value === '') {
      // LINE 20: Clear the Fahrenheit box too so it doesn't show leftover numbers or errors.
      setFahrenheit('');
    } else {
      // LINE 23: Convert the input text into a real decimal number, then apply formula: (C * 9/5) + 32
      const converted = (parseFloat(value) * 9) / 5 + 32;
      
      // LINE 25: Check if the math resulted in a invalid number (e.g. typing symbols).
      // If valid, round to 1 decimal place (`.toFixed(1)`) and update the Fahrenheit box!
      setFahrenheit(isNaN(converted) ? '' : converted.toFixed(1));
    }
  };

  // LINE 29: Function that runs every time you type inside the Fahrenheit input box.
  const handleFahrenheitChange = (e) => {
    
    // LINE 32: Read the value currently typed in the Fahrenheit input.
    const value = e.target.value;
    
    // LINE 33: Update our `fahrenheit` state immediately.
    setFahrenheit(value);

    // LINE 35: If the Fahrenheit input is empty, clear the Celsius input too.
    if (value === '') {
      setCelsius('');
    } else {
      // LINE 39: Convert text to a number, then apply reverse formula: (F - 32) * 5/9
      const converted = ((parseFloat(value) - 32) * 5) / 9;
      
      // LINE 41: If valid number, round to 1 decimal place and update the Celsius box!
      setCelsius(isNaN(converted) ? '' : converted.toFixed(1));
    }
  };

  // LINE 45: What React actually renders onto the browser screen (HTML / JSX).
  return (
    // LINE 47: A wrapper `div` box with basic CSS border styling.
    <div style={{ border: '2px solid #333', padding: '20px', borderRadius: '8px', maxWidth: '300px', margin: '20px auto' }}>
      
      {/* LINE 50: Component Header */}
      <h2>Temperature Converter</h2>

      {/* LINE 52: Container for the Celsius label and input field */}
      <div style={{ marginBottom: '15px' }}>
        <label>Celsius: </label>
        
        {/* LINE 56: The Celsius Input Field */}
        <input
          type="number"                  // Only allows numbers to be typed
          value={celsius}                // Binds the input box value to our `celsius` state
          onChange={handleCelsiusChange} // Fires `handleCelsiusChange` every time a key is pressed
          placeholder="e.g. 30"          // Grey text inside empty box
        />
      </div>

      {/* LINE 64: Container for the Fahrenheit label and input field */}
      <div>
        <label>Fahrenheit: </label>
        
        {/* LINE 68: The Fahrenheit Input Field */}
        <input
          type="number"                     // Only allows numbers
          value={fahrenheit}                // Binds input box value to our `fahrenheit` state
          onChange={handleFahrenheitChange} // Fires `handleFahrenheitChange` when typed into
          placeholder="e.g. 86"             // Grey text inside empty box
        />
      </div>
    </div>
  );
}

// LINE 78: Export `TempConverter` as the default output of this file 
// so `App.jsx` can import and use it.
export default TempConverter;