# ResearchPilot-AI Launcher Script
# This script starts both backend and frontend servers

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  ResearchPilot-AI Launcher" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

# Check for Python
try {
    python --version | Out-Null
} catch {
    Write-Host "ERROR: Python is not installed or not in PATH" -ForegroundColor Red
    exit 1
}

# Check for Node/npm
try {
    npm --version | Out-Null
} catch {
    Write-Host "ERROR: Node.js/npm is not installed or not in PATH" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Python and Node.js found" -ForegroundColor Green
Write-Host ""

# Start Backend
Write-Host "Starting Backend Server..." -ForegroundColor Yellow
$backendPath = Join-Path $projectRoot "ResearchPilot-AI\backend"
$backendCmd = "cd '$backendPath' && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"

# Start Frontend  
Write-Host "Starting Frontend Server..." -ForegroundColor Yellow
$frontendPath = Join-Path $projectRoot "ResearchPilot-AI\frontend"
$frontendCmd = "cd '$frontendPath' && npm install && npm run dev"

Write-Host ""
Write-Host "Opening servers in new terminals..." -ForegroundColor Cyan
Write-Host ""

# Open backend in new terminal
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd

# Small delay to avoid race conditions
Start-Sleep -Milliseconds 500

# Open frontend in new terminal
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCmd

Write-Host "================================" -ForegroundColor Green
Write-Host "Servers starting..." -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://localhost:8000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C in either terminal to stop" -ForegroundColor Yellow
