// // 1. Define a React component function named About[cite: 7]
// function About() {
  
//   // 2. Return JSX to render on screen[cite: 7]
//   return (
    
//     // 3. Container wrapper div[cite: 7]
//     <div>
      
//       {/* 4. Paragraph element with text content */}
//       <p>This is the about page.</p>

//     {/* 5. Close wrapper div */}
//     </div>
  
//   // 6. Close return statement
//   );

// // 7. Close About function
// }

// // 9. Export About component so other files can import and display it[cite: 7]
// export default About;


// 1. Component function declaration
function About() {
  
  // 2. State & Logic area (ready for future state hooks)
  const currentYear = 2026;
  const developerName = "Omelet";
  const location = "Kota Kinabalu, Sabah";

  // 3. Return JSX layout
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxW: '800px', margin: '0 auto' }}>
      
      {/* Hero Header Section */}
      <header style={{ borderBottom: '2px solid #ccc', pb: '1rem', mb: '1.5rem' }}>
        <h1>Welcome to {developerName}'s React Hub 🍳</h1>
        <p><strong>Status:</strong> Coding Bootcamp Student | Single Page App Architect</p>
        <p><strong>Base HQ:</strong> {location} ({currentYear})</p>
      </header>

      {/* Main Content Sections */}
      <main>
        {/* Developer Bio Card */}
        <section style={{ background: '#f4f4f4', padding: '1rem', borderRadius: '8px', mb: '1rem' }}>
          <h2>Who is Omelet?</h2>
          <ul>
            <li>Mid-30s tech enthusiast (born Nov 1992)</li>
            <li>Build: 168 cm / ~57 kg (Skinny build, max agility)</li>
            <li>Current Quest: Mastering HTML, CSS, JavaScript, and React</li>
          </ul>
        </section>

        {/* Battlestation Specs Card */}
        <section style={{ background: '#eef6ff', padding: '1rem', borderRadius: '8px', mb: '1rem' }}>
          <h2>Current Rig Specs 💻</h2>
          <p><em>Powered by SFF Cougar QBX Mini-ITX Setup</em></p>
          <ul>
            <li><strong>CPU:</strong> AMD Ryzen 5 7500F</li>
            <li><strong>GPU:</strong> NVIDIA RTX 3080 10GB</li>
            <li><strong>RAM:</strong> 32GB DDR5 5200MHz</li>
            <li><strong>Storage:</strong> 1TB NVMe + 2TB SATA SSD + 2TB HDD (5TB total space)</li>
            <li><strong>OS:</strong> Windows 11 Pro 24H2</li>
          </ul>
        </section>

        {/* Self-Sufficient Dream Project Card */}
        <section style={{ background: '#eafaf1', padding: '1rem', borderRadius: '8px' }}>
          <h2>Project: Autonomous Off-Grid Haven 🌿</h2>
          <p>
            Goal: A self-sufficient community plot for ~20 skilled individuals.
          </p>
          <ul>
            <li>Solar & Wind Power Generation</li>
            <li>Water Retention & Filtration Systems</li>
            <li>Agricultural Farm Plots</li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ marginTop: '2rem', textStyle: 'italic', fontSize: '0.9rem', color: '#666' }}>
        <p>Built with React & Client-Side Routing | No full reloads here!</p>
      </footer>

    </div>
  );
// Close About function
}

// 4. Export Component
export default About;