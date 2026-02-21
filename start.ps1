# Fitness Tracker - Quick Start Script
# This script helps you start both frontend and backend servers

Write-Host "🏃‍♂️ Fitness Tracker - Starting Application..." -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js detected: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit
}

# Get the script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Check if dependencies are installed
$serverPath = Join-Path $scriptPath "server"
$clientPath = Join-Path $scriptPath "client"

Write-Host ""
Write-Host "Checking dependencies..." -ForegroundColor Cyan

# Check server dependencies
if (-not (Test-Path (Join-Path $serverPath "node_modules"))) {
    Write-Host "Installing server dependencies..." -ForegroundColor Yellow
    Push-Location $serverPath
    npm install
    Pop-Location
}

# Check client dependencies
if (-not (Test-Path (Join-Path $clientPath "node_modules"))) {
    Write-Host "Installing client dependencies..." -ForegroundColor Yellow
    Push-Location $clientPath
    npm install
    Pop-Location
}

# Check if .env exists
$envPath = Join-Path $serverPath ".env"
if (-not (Test-Path $envPath)) {
    Write-Host ""
    Write-Host "⚠️  Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Please create .env file in server directory with your credentials" -ForegroundColor Yellow
    Write-Host "See .env.example for reference" -ForegroundColor Cyan
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/n)"
    if ($continue -ne "y") {
        exit
    }
}

Write-Host ""
Write-Host "✓ All dependencies installed" -ForegroundColor Green
Write-Host ""
Write-Host "Starting servers..." -ForegroundColor Cyan
Write-Host ""

# Start backend server in new window
Write-Host "🔧 Starting Backend Server (Port 8080)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$serverPath'; Write-Host '🔧 Backend Server' -ForegroundColor Magenta; npm run dev"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend server in new window
Write-Host "⚛️  Starting Frontend Server (Port 3000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$clientPath'; Write-Host '⚛️  Frontend Server' -ForegroundColor Cyan; npm start"

Write-Host ""
Write-Host "✓ Servers are starting..." -ForegroundColor Green
Write-Host ""
Write-Host "📝 Access your application:" -ForegroundColor Yellow
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend:  http://localhost:8080" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C in each terminal window to stop the servers" -ForegroundColor Gray
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
