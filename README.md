# Gamuda AI Academy - Cohort 5 Github Exercises

This repository contains practice scripts and exercises made by Days during the **Gamuda AI Academy (Cohort 5)** bootcamp. It covers full-stack web development fundamentals (JavaScript, React, FastAPI, PostgreSQL) through to cloud deployment and Generative AI / LLM application development.

## Repository Structure

* **`week-01/`:** Web fundamentals—HTML, CSS, layout basics, and introductory Git/GitHub workflows.
* **`week-02/`:** JavaScript fundamentals—variables, arrays, objects, manual loops, functions, OOP classes, recursion, and asynchronous `fetch`.
* **`week-03/`:** Introduction to React—Vite setup, JSX syntax, custom components, props, and debugging.
* **`Week04/`:** React interactivity & routing—conditional rendering, synthetic events, React Hooks (`useState`), and client-side navigation with React Router *(each subfolder is its own Vite project)*.
* **`Week05/`:** React side effects (`useEffect`) and API fetching, transitioning into backend fundamentals with Python and FastAPI *(each subfolder has its own Vite or Python environment)*.
* **`Week06/`:** Databases, data validation, and full-stack integration—PostgreSQL connections, Pydantic schemas, and connecting React to FastAPI via Axios.
* **`Week07-08/`:** Cloud deployment & Generative AI—Google Cloud Run/SQL basics, prompt engineering, Chain-of-Thought, structured output parsing, conversational memory, multimodal analysis (image/video), embeddings/RAG, and Streamlit UIs.

*(Note: Weeks 9 and 10 were dedicated to final capstone project development). Which I haven't done yet hehe..*

## General Setup Instructions

Because this repo spans multiple stacks (React/Vite on the frontend and Python/FastAPI/Streamlit on the backend), environments are isolated inside their respective week or exercise folders rather than at the root.

### Running React / Vite Projects

1. Navigate to the specific exercise folder (`cd <folder-name>`).
2. Open terminal and make sure to switch to cmd first:

   ```bash
   cmd
   npm install
   ```
3. Start the local development server:

   ```bash
   npm run dev
   ```

### Running Python / FastAPI / Streamlit Projects

1. Navigate to the specific exercise folder (`cd <folder-name>`).
2. Create and activate a virtual environment:

   ```bash
   cmd
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies (where `requirements.txt` is available):

   ```bash
   pip install -r requirements.txt
   ```
4. If the folder uses API keys or database credentials (such as `Week06` or `Week07-08`), create a `.env` file with the required variables before running the scripts.

## Tech Stack Covered

* **Frontend:** HTML5, CSS3, JavaScript (ES6+), React, Vite, React Router, Axios (CSS Tailwind was showcased during a lecture session but was never part of the syllabus)
* **Backend & Database:** Python, FastAPI, Pydantic, PostgreSQL, Uvicorn
* **AI & Cloud:** Google Gemini API, LangChain, Embeddings / RAG, Streamlit, Google Cloud Run & Cloud SQL