@echo off
echo ========================================
echo   Civic Sense - Startup Script
echo ========================================
echo.

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK
echo.

echo [2/4] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB: Running
) else (
    echo WARNING: MongoDB may not be running
    echo Please start MongoDB manually if needed
)
echo.

echo [3/4] Starting Backend Server...
cd backend
if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
)
if not exist "uploads" (
    echo Creating uploads directory...
    mkdir uploads
)
start "Civic Sense Backend" cmd /k "npm start"
echo Backend starting on http://localhost:5000
timeout /t 3 /nobreak >nul
echo.

echo [4/4] Starting Frontend Server...
cd ..\frontend
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
)
start "Civic Sense Frontend" cmd /k "npm start"
echo Frontend starting on http://localhost:3000
echo.

echo ========================================
echo   Servers Starting...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Wait 10-15 seconds for servers to start
echo Then open http://localhost:3000 in your browser
echo.
echo Press any key to exit this window...
pause >nul
