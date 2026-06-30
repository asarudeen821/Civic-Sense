@echo off
echo ========================================
echo   Civic Sense - System Check
echo ========================================
echo.

echo Checking Node.js...
node --version
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found!
    echo Please install from https://nodejs.org/
) else (
    echo [OK] Node.js installed
)
echo.

echo Checking npm...
npm --version
if %errorlevel% neq 0 (
    echo [ERROR] npm not found!
) else (
    echo [OK] npm installed
)
echo.

echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] MongoDB is running
) else (
    echo [WARNING] MongoDB not detected
)
echo.

echo Checking port 3000...
netstat -ano | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 3000 is in use
    netstat -ano | findstr :3000
) else (
    echo [OK] Port 3000 is available
)
echo.

echo Checking port 5000...
netstat -ano | findstr :5000 >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 5000 is in use
    netstat -ano | findstr :5000
) else (
    echo [OK] Port 5000 is available
)
echo.

echo Checking frontend directory...
if exist "frontend\package.json" (
    echo [OK] Frontend found
    if exist "frontend\node_modules" (
        echo [OK] Frontend dependencies installed
    ) else (
        echo [WARNING] Frontend dependencies not installed
        echo Run: cd frontend && npm install
    )
) else (
    echo [ERROR] Frontend directory not found!
)
echo.

echo Checking backend directory...
if exist "backend\package.json" (
    echo [OK] Backend found
    if exist "backend\node_modules" (
        echo [OK] Backend dependencies installed
    ) else (
        echo [WARNING] Backend dependencies not installed
        echo Run: cd backend && npm install
    )
) else (
    echo [ERROR] Backend directory not found!
)
echo.

echo ========================================
echo   Diagnosis Complete
echo ========================================
echo.
echo To start the application:
echo 1. Run START_APP.bat
echo 2. Wait 15 seconds
echo 3. Open http://localhost:3000
echo.
pause
