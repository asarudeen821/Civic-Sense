@echo off
echo Stopping existing Node processes...
taskkill /F /IM node.exe 2>nul

echo Starting backend server...
cd /d "%~dp0backend"
start "Backend Server" cmd /k "node server.js"

echo Starting frontend development server...
cd /d "%~dp0frontend"
start "Frontend Server" cmd /k "npm start"

echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
pause