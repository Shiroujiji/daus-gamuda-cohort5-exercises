# Week 6: Databases, Data Validation & Full-Stack Integration

This week bridges the backend and frontend—covering PostgreSQL database connections, request/response validation with Pydantic, and connecting a React frontend to a FastAPI backend using Axios.

## Setup & Environment

Each subfolder is its own isolated environment:

### Backend (Python)

Applies to `6-2-Postgre-Test/`, `6-3-Pydantic-Practice/`, and the backend inside `6-4-Axios Practice/`:

1. `cd` into the target folder.
2. Create and activate a virtual environment:
   * `python -m venv venv`
   * Windows: `venv\Scripts\activate` | Mac/Linux: `source venv/bin/activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Run the script (`python filename.py`) or start the FastAPI server (`uvicorn main:app --reload`).

### Frontend (`6-4-Axios Practice` only)

1. `cd` into the frontend subfolder inside `6-4-Axios Practice/`.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## Folder Contents

* **`6-2-Postgre-Test/`:** Setting up and testing PostgreSQL database connections, queries, and ORM/driver operations in Python.
* **`6-3-Pydantic-Practice/`:** Defining Pydantic schemas/models for request payload validation, data parsing, and serialization in FastAPI.
* **`6-4-Axios Practice/`:** Full-stack practice containing both a FastAPI backend and a React frontend communicating via Axios HTTP requests (`GET`, `POST`, etc.).