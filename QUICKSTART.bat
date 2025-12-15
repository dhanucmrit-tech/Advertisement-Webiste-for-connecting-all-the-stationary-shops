@echo off
REM BADSHA Shopping - Quick Start Script
REM This script installs dependencies and starts both servers

echo.
echo ============================================
echo     BADSHA Shopping - Quick Start
echo ============================================
echo.

REM Check if node_modules exists for backend
if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
    if errorlevel 1 (
        echo Error installing backend dependencies
        pause
        exit /b 1
    )
)

REM Check if client/node_modules exists
if not exist "client\node_modules" (
    echo Installing frontend dependencies...
    cd client
    call npm install
    if errorlevel 1 (
        echo Error installing frontend dependencies
        cd ..
        pause
        exit /b 1
    )
    cd ..
)

echo.
echo ============================================
echo Dependencies installed successfully!
echo ============================================
echo.
echo Starting servers...
echo.
echo Open two PowerShell/Command Prompt windows:
echo.
echo Terminal 1 (Backend - Port 3000):
echo   cd /d "%cd%"
echo   npm start
echo.
echo Terminal 2 (Frontend - Port 5173):
echo   cd /d "%cd%\client"
echo   npm run dev
echo.
echo Then open browser to: http://localhost:5173
echo.
pause
