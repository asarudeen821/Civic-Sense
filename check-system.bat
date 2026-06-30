@echo off
echo ========================================
echo   CIVIC SENSE - SYSTEM CHECK
echo ========================================
echo.

REM Check if MongoDB is running
echo [1/3] Checking MongoDB...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% equ 0 (
    echo [OK] MongoDB is running
) else (
    echo [WARNING] MongoDB is not running
    echo Starting MongoDB...
    net start MongoDB 2>nul
    if %errorlevel% neq 0 (
        echo [ERROR] Could not start MongoDB. Please start it manually.
    )
)
echo.

REM Check if backend is running
echo [2/3] Checking Backend Server...
curl -s http://localhost:5000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Backend is running on port 5000
) else (
    echo [ERROR] Backend is NOT running!
    echo Please start backend: cd backend && npm start
)
echo.

REM Check if frontend is running
echo [3/3] Checking Frontend...
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Frontend is running on port 3000
) else (
    echo [WARNING] Frontend is not running
    echo Please start frontend: cd frontend && npm start
)
echo.

echo ========================================
echo   SYSTEM CHECK COMPLETE
echo ========================================
echo.
pause
