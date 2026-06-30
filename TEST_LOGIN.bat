@echo off
echo ========================================
echo TESTING LOGIN FUNCTIONALITY
echo ========================================
echo.

echo [1] Testing Backend Health...
curl -X GET http://localhost:5000/api/health
echo.
echo.

echo [2] Testing Login Endpoint...
echo Enter email:
set /p email=
echo Enter password:
set /p password=

curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"%email%\",\"password\":\"%password%\"}"

echo.
echo.
echo ========================================
echo Test Complete!
echo ========================================
pause
