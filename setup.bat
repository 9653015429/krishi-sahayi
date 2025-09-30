@echo off
echo Starting Krishi Sahayi Setup for Windows...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo Choose the LTS version and make sure to add it to PATH
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ERROR: package.json not found
    echo Please make sure you're in the krishi-sahayi project directory
    pause
    exit /b 1
)

echo Installing dependencies...
npm install

if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    echo Try running: npm cache clean --force
    echo Then run this script again
    pause
    exit /b 1
)

echo.
echo ✅ Setup completed successfully!
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Or double-click start.bat to start the server
echo.
pause