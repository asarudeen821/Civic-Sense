@echo off
echo ========================================
echo   Civic Sense Backend Server
echo   All complaints visible to all users
echo ========================================
echo.
cd /d "%~dp0backend"
echo Starting server on http://localhost:5000
echo Press Ctrl+C to stop
echo.
node test-server.js
pause