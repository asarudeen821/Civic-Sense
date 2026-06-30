@echo off
color 0A
title Civic Sense - Emergency Fix & Start

echo ============================================================
echo              CIVIC SENSE - EMERGENCY FIX
echo ============================================================
echo.

REM Check if running as admin
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo [WARNING] Not running as administrator
    echo Some operations may fail
    echo.
)

echo [STEP 1/8] Killing existing Node processes...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo [OK] Processes cleared
echo.

echo [STEP 2/8] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is NOT installed!
    echo.
    echo Please install Node.js:
    echo 1. Go to: https://nodejs.org/
    echo 2. Download LTS version
    echo 3. Install and restart computer
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)
node --version
echo [OK] Node.js found
echo.

echo [STEP 3/8] Checking npm...
npm --version
echo [OK] npm found
echo.

echo [STEP 4/8] Cleaning backend...
cd backend
if exist "node_modules" (
    echo Removing old backend dependencies...
    rmdir /s /q node_modules 2>nul
)
if exist "package-lock.json" (
    del package-lock.json 2>nul
)
if not exist "uploads" (
    mkdir uploads
)
echo [OK] Backend cleaned
echo.

echo [STEP 5/8] Installing backend dependencies...
echo This may take 2-3 minutes...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo [ERROR] Backend installation failed!
    echo Try running: npm install --force
    pause
    exit /b 1
)
echo [OK] Backend dependencies installed
echo.

echo [STEP 6/8] Cleaning frontend...
cd ..\frontend
if exist "node_modules" (
    echo Removing old frontend dependencies...
    rmdir /s /q node_modules 2>nul
)
if exist "package-lock.json" (
    del package-lock.json 2>nul
)
echo [OK] Frontend cleaned
echo.

echo [STEP 7/8] Installing frontend dependencies...
echo This may take 3-5 minutes...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo [ERROR] Frontend installation failed!
    echo Try running: npm install --force
    pause
    exit /b 1
)
echo [OK] Frontend dependencies installed
echo.

echo [STEP 8/8] Starting servers...
cd ..

REM Start MongoDB check
echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] MongoDB is running
) else (
    echo [WARNING] MongoDB not detected
    echo If you're using local MongoDB, please start it:
    echo    mongod
    echo Or start MongoDB service:
    echo    net start MongoDB
    echo.
    echo Press any key to continue anyway...
    pause >nul
)
echo.

REM Start Backend
echo Starting Backend Server...
cd backend
start "Civic Sense Backend" cmd /k "echo Backend Server && echo =============== && npm start"
timeout /t 5 /nobreak >nul
echo [OK] Backend starting on http://localhost:5000
echo.

REM Start Frontend
echo Starting Frontend Server...
cd ..\frontend
start "Civic Sense Frontend" cmd /k "echo Frontend Server && echo ================ && npm start"
echo [OK] Frontend starting on http://localhost:3000
echo.

echo ============================================================
echo                    STARTUP COMPLETE
echo ============================================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo WAIT 15-20 SECONDS for servers to fully start
echo Browser should open automatically
echo.
echo If browser doesn't open, manually go to:
echo    http://localhost:3000
echo.
echo To stop servers: Close the terminal windows
echo.
echo ============================================================
echo.
pause
