@echo off
echo ========================================
echo   Civic Sense - GitHub Deployment
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed!
    echo Please install Git from: https://git-scm.com/downloads
    pause
    exit /b 1
)

echo [1/5] Checking Git repository status...
if not exist .git (
    echo Initializing Git repository...
    git init
)

echo.
echo [2/5] Staging all files...
git add .

echo.
echo [3/5] Enter commit message:
set /p COMMIT_MSG="Commit message: "
if "%COMMIT_MSG%"=="" set COMMIT_MSG=Update deployment configuration

git commit -m "%COMMIT_MSG%"

echo.
echo [4/5] Checking remote repository...
git remote -v | findstr origin >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo Remote repository not configured.
    echo Please create a repository on GitHub first.
    echo.
    set /p REPO_URL="Enter your GitHub repository URL: "
    git remote add origin %REPO_URL%
)

echo.
echo [5/5] Pushing to GitHub...
git branch -M main 2>nul
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   SUCCESS! Code pushed to GitHub
    echo ========================================
    echo.
    echo Next steps:
    echo 1. Deploy backend to Railway: https://railway.app
    echo 2. Deploy frontend to Vercel: https://vercel.com
    echo 3. Set up MongoDB Atlas: https://mongodb.com/cloud/atlas
    echo.
    echo See VERCEL_DEPLOYMENT_GUIDE.md for detailed instructions.
    echo.
) else (
    echo.
    echo ========================================
    echo   ERROR! Push failed
    echo ========================================
    echo.
    echo Possible issues:
    echo - Check your internet connection
    echo - Verify GitHub credentials
    echo - Ensure repository exists on GitHub
    echo.
)

pause
