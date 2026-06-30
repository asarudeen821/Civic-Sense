@echo off
echo ========================================
echo   CIVIC SENSE APPLICATION STARTUP
echo ========================================
echo.

REM Test if backend is already running
echo [1/4] Checking if backend is running...
node test-backend.js 2>nul
if %errorlevel% equ 0 (
    echo Backend is already running!
    goto :start_frontend
)

echo Backend is not running. Starting backend...
echo.

REM Start MongoDB (if not running)
echo [2/4] Checking MongoDB...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% neq 0 (
    echo Starting MongoDB service...
    net start MongoDB 2>nul
    if %errorlevel% neq 0 (
        echo WARNING: Could not start MongoDB service.
        echo Please start MongoDB manually or ensure it's installed.
        echo.
    )
) else (
    echo MongoDB is running!
)
echo.

REM Start Backend
echo [3/4] Starting Backend Server...
start "Civic Sense Backend" cmd /k "cd backend && npm start"
echo Waiting for backend to start...
timeout /t 5 /nobreak >nul
echo.

:start_frontend
REM Start Frontend
echo [4/4] Starting Frontend...
start "Civic Sense Frontend" cmd /k "cd frontend && npm start"
echo.

echo ========================================
echo   STARTUP COMPLETE!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
