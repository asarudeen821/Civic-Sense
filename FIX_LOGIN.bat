@echo off
echo ========================================
echo FIXING LOGIN ISSUES - RESTART SCRIPT
echo ========================================
echo.

echo [Step 1] Stopping all Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul
echo Done!
echo.

echo [Step 2] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB is running
) else (
    echo WARNING: MongoDB is not running!
    echo Please start MongoDB manually
    pause
)
echo.

echo [Step 3] Starting Backend Server...
cd "civic-sense-app\backend"
start "Backend Server" cmd /k "node server.js"
timeout /t 5 /nobreak >nul
echo Backend started on http://localhost:5000
echo.

echo [Step 4] Starting Frontend Server...
cd ..\frontend
start "Frontend Server" cmd /k "npm start"
echo Frontend starting on http://localhost:3000
echo.

echo ========================================
echo SERVERS STARTED!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Check the server windows for any errors.
echo.
echo TROUBLESHOOTING:
echo - If login fails, check backend console for error messages
echo - Verify MongoDB is running
echo - Check if user exists in database
echo - Try registering a new user first
echo.
pause
