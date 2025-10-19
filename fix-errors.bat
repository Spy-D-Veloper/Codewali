@echo off
echo ========================================
echo   Codewali Quest - Error Fix Script
echo ========================================
echo.

echo [1/5] Checking Node.js installation...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo [OK] Node.js installed
echo.

echo [2/5] Checking .env file...
if not exist .env (
    echo [WARNING] .env file not found!
    echo Creating .env file from template...
    copy .env.example .env >nul 2>nul
    echo.
    echo [IMPORTANT] You MUST configure Firebase credentials in .env file
    echo.
    echo Opening .env file now...
    timeout /t 2 >nul
    start notepad .env
    echo.
    echo ========================================
    echo   STOP! Configure .env first!
    echo ========================================
    echo.
    echo 1. Get Firebase credentials from:
    echo    https://console.firebase.google.com
    echo.
    echo 2. Replace demo values in .env file
    echo.
    echo 3. Save the file
    echo.
    echo 4. Run this script again
    echo.
    pause
    exit /b 0
) else (
    echo [OK] .env file exists
    
    REM Check if it contains demo values
    findstr /C:"AIzaSyDEMO_KEY_REPLACE_ME" .env >nul 2>nul
    if %errorlevel% equ 0 (
        echo [WARNING] .env contains DEMO values!
        echo You need to replace them with real Firebase credentials
        echo.
        echo Opening .env file...
        start notepad .env
        echo.
        echo Update the file and run this script again
        pause
        exit /b 0
    ) else (
        echo [OK] .env configured with real values
    )
)
echo.

echo [3/5] Checking dependencies...
if not exist node_modules (
    echo [WARNING] node_modules not found
    echo Installing dependencies... This may take a few minutes...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Installation failed!
        echo Try: npm cache clean --force
        pause
        exit /b 1
    )
) else (
    echo [OK] Dependencies installed
)
echo.

echo [4/5] Verifying key files...
if not exist src\App.jsx (
    echo [ERROR] src\App.jsx not found!
    exit /b 1
)
if not exist src\main.jsx (
    echo [ERROR] src\main.jsx not found!
    exit /b 1
)
if not exist src\firebase\config.js (
    echo [ERROR] src\firebase\config.js not found!
    exit /b 1
)
echo [OK] All key files present
echo.

echo [5/5] Starting development server...
echo.
echo ========================================
echo   SUCCESS! Server starting...
echo ========================================
echo.
echo Opening browser in 5 seconds...
echo Server will run at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.
timeout /t 5 >nul
start http://localhost:3000
echo.
npm run dev
