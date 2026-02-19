@echo off
REM ResearchPilot-AI Launcher Script for Windows

setlocal enabledelayedexpansion

echo.
echo ================================
echo   ResearchPilot-AI Launcher
echo ================================
echo.

REM Check for Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    pause
    exit /b 1
)

REM Check for npm
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js/npm is not installed or not in PATH
    pause
    exit /b 1
)

echo [OK] Python and Node.js found
echo.
echo Starting Backend Server...
start "ResearchPilot Backend" python -m uvicorn ResearchPilot-AI/backend/main.py --reload --host 0.0.0.0 --port 8000

echo Starting Frontend Server...
start "ResearchPilot Frontend" cmd /k cd ResearchPilot-AI\frontend && npm install && npm run dev

echo.
echo ================================
echo Servers starting...
echo ================================
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
echo.
pause
