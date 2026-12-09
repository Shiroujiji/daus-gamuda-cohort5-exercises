# Weeks 7 & 8: Cloud Deployment, Generative AI & LLMs

This directory combines the hands-on practice scripts from Weeks 7 and 8 into a single environment. It covers cloud deployment basics (Cloud Run & Cloud SQL) followed by building Generative AI and LLM applications using Python, LangChain/Gemini, and Streamlit. All files use Gemini 3.5 Flash Lite API key as it is the most effective free version out of all models.

Everything is still subject to change, whenever I decide to separate the weeks or not.

## Setup & Environment

All scripts in this folder share a single Python virtual environment:

1. Create and activate the virtual environment:
   * `python -m venv venv`
   * Windows: `venv\Scripts\activate` | Mac/Linux: `source venv/bin/activate`
2. Install dependencies:
   * `pip install -r requirements.txt`
3. Environment Variables:
   * Create a `.env` file in this directory with your API keys (e.g., `GEMINI_API_KEY`) and database credentials before running the scripts.
4. Running scripts:
   * Standard scripts: `python <filename>.py`
   * FastAPI backend (`main.py`): `uvicorn main:app --reload`
   * Streamlit apps: `streamlit run streamlit.py` (or `streamlit run streamlitkyc.py`)

## File Overview

### Cloud & Backend Basics

* **`database.py` & `models.py`:** Database connection setup and SQLAlchemy/Pydantic models for Cloud SQL / PostgreSQL integration.
* **`main.py`:** FastAPI application entry point and endpoints.

### Prompt Engineering, Parsing & Memory

* **`coffeetest.py`:** Basic LLM API call and prompt testing.
* **`cotpractice.py`:** Chain-of-Thought (CoT) prompting experiments.
* **`thinkinglevel.py`:** Testing reasoning/thinking budget configurations with LLMs.
* **`outputparser.py`:** Structuring and parsing LLM responses into predictable formats (e.g., JSON/Pydantic).
* **`conversationalmemorychat.py`:** Implementing chat history and conversational memory across multi-turn interactions.

### Summarization & Multimodal Analysis

* **`textsummary.py` & `webpagesummary.py`:** Summarizing plain text and scraped webpage content.
* **`imganalytics.py` & `vidanalytics.py`:** Multimodal AI scripts for analyzing images and video inputs.

### Embeddings, RAG & Streamlit UIs

* **`embeddings.py`, `example_1.py`, `example_2.py`:** Generating vector embeddings and practicing semantic search / Retrieval-Augmented Generation (RAG) using `facts.txt` and `onboarding.md` as sample knowledge bases.
* **`streamlit.py` & `streamlitkyc.py`:** Interactive web interfaces built with Streamlit (including a Know-Your-Customer / document verification prototype).