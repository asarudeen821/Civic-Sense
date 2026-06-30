@echo off
echo ========================================
echo   CIVIC SENSE - Installation Script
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
echo ✓ Node.js is installed

echo.
echo [2/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed

echo.
echo [3/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed

echo.
echo [4/4] Setup Complete!
echo.
echo ========================================
echo   Installation Successful! ✓
echo ========================================
echo.
echo Next Steps:
echo 1. Start MongoDB: mongod
echo 2. Start Backend: cd backend ^&^& npm start
echo 3. Start Frontend: cd frontend ^&^& npm start
echo.
echo For detailed instructions, see QUICKSTART.md
echo.
pause
