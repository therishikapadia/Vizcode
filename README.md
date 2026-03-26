# VizCode

VizCode is a comprehensive code visualizer tool that enables step-by-step trace of your code execution, powered by LangChain and LLMs natively displaying Data Structures.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- Backend: FastAPI + LangChain

## Features
- Step-by-step LLM analysis
- Fully smart UI rendering array, stacks, queues, linked lists, binary trees.
- Syntax highlights with Monaco Editor
- Modern UI interface

## Core Architecture
- The backend takes code from the UI, and wraps it into a `PromptTemplate`.
- We use `langchain-openai` strictly formatted with `with_structured_output` driven by a `Pydantic` output parser.
- The UI gets exact granular state and creates visual animations using `framer-motion`.

## Running the Project

### Pre-requisites
- Node.js 18+
- Python 3.9+
- Ollama installed locally with the `gptoss:20b` model (`ollama run gptoss:20b`)

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server (Ollama must be running in the background):
   ```bash
   uvicorn main:app --reload --port 8000
   ```

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (already installed during setup usually):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`.

Enjoy the step-by-step code visualization!
