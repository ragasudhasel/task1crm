# AI CRM HCP

An AI-first Customer Relationship Management (CRM) platform designed specifically for pharmaceutical sales representatives. This application allows representatives to seamlessly log and query interactions with Healthcare Professionals (HCPs) using natural language through an intelligent AI chat interface, moving away from tedious manual form entry.

## 🚀 Key Features (The 5 Core Tools)

This CRM leverages an AI agent to automatically execute specific actions based on the user's intent. The 5 core tools implemented are:

1. **Log Interaction**: 
   - **How it works:** The user types a natural summary (e.g., "Met Dr. Smith and he asked for samples"). The AI extracts the doctor's name, discussion topic, infers sentiment, and generates a concise summary and outcome.
   - **Action:** Saves a new structured record directly to the database.

2. **Edit Interaction**: 
   - **How it works:** Users can request updates to previous meetings (e.g., "Add a follow-up for next Tuesday to the last meeting"). 
   - **Action:** The AI identifies the missing information and updates the most recent interaction in the database.

3. **Search HCP**: 
   - **How it works:** Reps can ask the AI about a specific doctor (e.g., "Find past interactions with Dr. Smith").
   - **Action:** Queries the database for all past meetings with that specific HCP and returns a summarized list of discussion topics.

4. **Generate Follow-up**: 
   - **How it works:** Reps can ask for advice on next steps (e.g., "What should I do next for Dr. Smith?").
   - **Action:** Analyzes the context and generates intelligent, actionable next steps (like scheduling a product demo or sending clinical trial papers).

5. **Summarize Interaction**: 
   - **How it works:** Managers or reps can request a high-level overview (e.g., "Summarize my recent meetings").
   - **Action:** Aggregates recent database logs and provides a broad summary of frequently discussed topics and overall HCP sentiment.

---

## 🏗 Architecture & Tech Stack

The application is split into a modern React frontend and a robust Python backend, powered by LangGraph for agentic workflow routing.

- **Frontend**: React.js, Vite, Redux Toolkit (State Management), Tailwind CSS (Styling), Lucide React (Icons).
- **Backend**: FastAPI, SQLite (Relational Database), SQLAlchemy (ORM), Pydantic.
- **AI Agent & LLM**: LangGraph (for graph-based tool routing), LangChain, Groq API (running `gemma2-9b-it`).

---

## ⚙️ How it Works (Code Flow)

1. **User Input:** The user types a message in the React chat interface.
2. **API Call:** The frontend sends a POST request to the FastAPI backend.
3. **Intent Classification (LangGraph):** The message enters the LangGraph state machine at the `intent_node`. The Groq LLM analyzes the text, determines the user's intent, and extracts relevant entities (like names, topics, and sentiment) as JSON.
4. **Tool Routing:** Based on the classified intent, LangGraph's conditional edges route the workflow to the specific tool node (e.g., `log_interaction_tool`).
5. **Database Execution:** The selected tool uses SQLAlchemy to perform the necessary CRUD operations on the SQLite database.
6. **Response:** The tool generates a human-readable response string which is passed back through FastAPI to the frontend.

---

## 💻 Installation & Setup

### Prerequisites
- Node.js (v16+)
- Python 3.9+
- A [Groq API Key](https://console.groq.com/) for the LLM.

### 1. Backend Setup
Navigate to the backend directory and set up the Python environment:
```bash
cd backend
python -m venv venv

# Activate the virtual environment
# On Windows:
.\venv\Scripts\Activate.ps1
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn sqlalchemy pydantic langgraph langchain-groq python-dotenv

# Set up environment variables
# Create a .env file in the backend directory and add your Groq API key:
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
```

Start the backend server:
```bash
uvicorn app.main:app --reload
```
*The backend will run on `http://localhost:8000`.*

### 2. Frontend Setup
Open a new terminal window and navigate to the frontend directory:
```bash
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
*The frontend will run on `http://localhost:5175`.*

---

## 📂 Project Structure

```text
ai-crm-hcp/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI application entry point
│   │   ├── models.py        # SQLAlchemy database models
│   │   ├── schemas.py       # Pydantic validation schemas
│   │   ├── database.py      # SQLite connection setup
│   │   └── graph/           # LangGraph Agent logic
│   │       ├── graph.py     # State machine and intent routing
│   │       ├── state.py     # Graph state definitions
│   │       └── tools.py     # The 5 core tools executing DB logic
│   └── .env                 # API Keys
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components (ChatBox, Form, Sidebar, etc.)
│   │   ├── pages/           # Page views (ChatPage, Dashboard)
│   │   ├── redux/           # Redux slices for state management
│   │   ├── App.jsx          # Main React App routing
│   │   └── main.jsx         # Vite entry point
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
└── start.ps1                # Quickstart script for Windows
```
