// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

import "./App.css";
import Button from "./components/Button";
import DynamicList from "./components/DynamicList";
import InteractiveButton from "./components/InteractiveButton";
import ImageGallery from "./components/ImgGallery";

function App() {
  // Event handler for Text Input
  const handleInputChange = (event) => {
    console.log("--- INPUT CHANGE EVENT ---");
    console.log("Typed Value:", event.target.value);
    console.log("Synthetic Event:", event);
  };

  // Event handler for Form Submit
  const handleSubmit = (event) => {
    event.preventDefault(); // Stop full browser page reload
    console.log("--- FORM SUBMITTED ---");
    console.log("Form submission intercepted by React!");
  };

  return (
    <div className="dashboard">
      <header>
        <h1>React Event Lab</h1>
        <p>
          Press <strong>F12</strong> to open DevTools Console and observe
          SyntheticEvents live.
        </p>
      </header>

      <div className="event-grid">
        {/* Card 3: Interactive Button Mouse Events */}
        <div className="card">
          <h3>1. Mouse Events (Hover & Press)</h3>
          <InteractiveButton />
        </div>
        <div className="card">
          <h3>2. Event Delegation (Dynamic List)</h3>
          <DynamicList />
        </div>
        {/* Card 1: Click Event */}
        <div className="card">
          <h3>3. Click Event (onClick)</h3>
          <Button />
        </div>

        {/* Card 2: Typing Event */}
        <div className="card">
          <h3>4. Input Event (onChange)</h3>
          <input
            type="text"
            className="input-field"
            placeholder="Type something here..."
            onChange={handleInputChange}
          />
          <div className="hint">
            Logs every keypress to console in real-time.
          </div>
        </div>

        {/* Card 3: Form Submit Event */}
        <div className="card">
          <h3>5. Submit Event (onSubmit)</h3>
          <form onSubmit={handleSubmit}>
            <button type="submit" className="btn-primary">
              Test Prevent Default
            </button>
          </form>
          <div className="hint">
            Uses <code>e.preventDefault()</code> to stop page reloads.
          </div>
        </div>
      </div>
      <ImageGallery />
    </div>
    
  );
}

export default App;
