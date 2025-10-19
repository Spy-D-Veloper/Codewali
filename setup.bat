@echo off
echo ========================================
echo   Codewali Quest - Setup Script
echo   Festival of Light and Logic
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [INFO] Node.js version:
node --version
echo.

echo [INFO] npm version:
npm --version
echo.

REM Check if .env file exists
if not exist .env (
    echo [WARNING] .env file not found!
    echo.
    echo Creating .env file from template...
    copy .env.example .env >nul
    echo.
    echo [ACTION REQUIRED] Please edit .env file with your Firebase credentials
    echo Press any key to open .env file...
    pause >nul
    notepad .env
    echo.
)

echo [STEP 1/4] Installing dependencies...
echo This may take a few minutes...
echo.
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Installation failed!
    pause
    exit /b 1
)

echo.
echo [STEP 2/4] Checking Firebase configuration...
if exist src\firebase\config.js (
    echo [OK] Firebase config file found
) else (
    echo [ERROR] Firebase config file not found!
)

echo.
echo [STEP 3/4] Creating necessary directories...
if not exist dist mkdir dist
if not exist public mkdir public
echo [OK] Directories created

echo.
echo [STEP 4/4] Setup complete!
echo.
echo ========================================
echo   NEXT STEPS:
echo ========================================
echo.
echo 1. Configure Firebase:
echo    - Create a Firebase project at https://console.firebase.google.com
echo    - Enable Email/Password Authentication
echo    - Create a Firestore Database
echo    - Add your credentials to .env file
echo.
echo 2. Start development server:
echo    npm run dev
echo.
echo 3. Build for production:
echo    npm run build
echo.
echo 4. Deploy your app:
echo    - Vercel: vercel
echo    - Firebase: firebase deploy
echo.
echo ========================================
echo   Happy Diwali! May the code be with you!
echo ========================================
echo.
pause
