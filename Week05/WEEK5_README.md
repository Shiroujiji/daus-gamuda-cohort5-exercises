# Week 5: React Side Effects, API Fetching & Intro to Python/FastAPI

This week wraps up core frontend concepts with React side effects and external API fetching before transitioning into backend development with Python and FastAPI. *(Note: Section 5.3.2 on Firebase was skipped).*

## Setup & Environment

Every subfolder in this directory has its own isolated environment, split between React (Vite) for the first half and Python for the second half:

### Frontend Folders (`5-1` & `5-2`)

1. `cd` into the project folder (e.g., `cd 5-1-side-effects`).
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

### Backend Folders (`5-3-1` & `5-5`)

1. `cd` into the folder (or `Backend/` inside `5-5-Python-FastAPI-lesson`).
2. Create and activate a virtual environment:
   * `python -m venv venv`
   * Windows: `venv\Scripts\activate` | Mac/Linux: `source venv/bin/activate`
3. Run the Python script (`python filename.py`) or start the FastAPI server (`uvicorn main:app --reload`).

## Folder Contents

* **`5-1-side-effects/`:** Using the `useEffect` hook to manage component lifecycles, side effects, and cleanup functions.
* **`5-2-api-integration/`:** Fetching external data in React, handling loading/error states, and rendering API responses.
* **`5-3-1-Python-Intor/`:** Python fundamentals—syntax, data structures, loops, functions, and basic scripting.
* **`5-5-Python-FastAPI-lesson/`:** Building a backend API with FastAPI, defining routes/endpoints, and handling HTTP requests.