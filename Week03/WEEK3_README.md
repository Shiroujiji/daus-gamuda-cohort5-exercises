# Week 3: React Foundation & Development Environment

Transitions into modern frontend development using React.

## Setup & Environment

Week 3 now uses **Vite + React** development environment. To run the project locally:

1. Open terminal and type `cmd`
2. Create the environment: `npm create vite@latest`.
3. Name your project, choose React, then JavaScript, ESLint, and finally choose Yes and start. Wait until installation is finished.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

## Project Structure & Contents

* **`src/App.jsx` & `src/App.css`:** The main root component and styling that brings together and renders the exercise components.
* **`src/components/PersonalInfo.jsx`:** A functional component practicing JSX fundamentals, including embedding JavaScript variables, rendering lists with `.map()`, displaying dynamic dates/times, and self-closing image tags.
* **`src/components/Exercise4.jsx`:** A debugging exercise focused on fixing common JSX syntax errors (single parent wrapper elements, `className` instead of `class`, and properly closed tags).