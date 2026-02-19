# 🚀 Quick Start Guide

## Easy Way (Recommended)

### On Windows:

**Double-click one of these:**
- `run.bat` - Simple batch script (recommended for beginners)
- `run.ps1` - PowerShell script

Or run from terminal:
```powershell
.\run.ps1
```

This will automatically:
- ✅ Open Backend server on `http://localhost:8000`
- ✅ Open Frontend server on `http://localhost:5173`
- ✅ Install npm dependencies automatically

---

## Manual Way

If you prefer to run terminals manually:

### Terminal 1 - Backend:
```powershell
cd ResearchPilot-AI\backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Terminal 2 - Frontend:
```powershell
cd ResearchPilot-AI\frontend
npm install    # First time only
npm run dev
```

---

## Access the Application

Once both servers are running:
- **Frontend:** Open `http://localhost:5173` in your browser
- **Backend API:** `http://localhost:8000`
- **API Docs:** `http://localhost:8000/docs`

---

## Troubleshooting

**Python not found?**
- Install Python from https://www.python.org/
- Add to PATH during installation

**npm not found?**
- Install Node.js from https://nodejs.org/
- npm comes with Node.js

**Port 8000 or 5173 already in use?**
- Kill the process or change the port in the startup commands

---

## What's Running

- **Backend (FastAPI):** Port 8000 - Handles API, database, AI agents
- **Frontend (React):** Port 5173 - Web interface
- **Database:** SQLite (auto-created in backend)
- **Vector Store:** FAISS (auto-created in backend)
