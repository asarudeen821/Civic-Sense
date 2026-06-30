@echo off
echo ========================================
echo   Civic Sense App - Full Stack Start
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version
echo.

REM Check if MongoDB is running
echo Checking MongoDB...
netstat -ano | findstr :27017 >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  MongoDB doesn't appear to be running on port 27017
    echo Please start MongoDB and try again
    echo.
) else (
    echo ✅ MongoDB appears to be running
)
echo.

REM Start backend in a new window
echo Starting Backend Server...
start "Civic Sense Backend" cmd /k "cd backend && echo 🚀 Starting backend on port 5000... && npm start"

REM Wait for backend to initialize
echo Waiting for backend to start (10 seconds)...
timeout /t 10 /nobreak >nul

REM Start frontend in a new window
echo Starting Frontend Server...
start "Civic Sense Frontend" cmd /k "cd frontend && echo 🌐 Starting frontend on port 3000... && npm start"

echo.
echo ========================================
echo   Servers Starting...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Check the two new command windows for status
echo.
echo Press any key to open the app in browser...
pause >nul
start http://localhost:3000
