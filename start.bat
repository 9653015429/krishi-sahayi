@echo off
echo Starting Krishi Sahayi Development Server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Dependencies not installed. Installing now...
    npm install
    if errorlevel 1 (
        echo Failed to install dependencies
        pause
        exit /b 1
    )
)

echo Starting development server...
echo The app will open at http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

npm run dev

pause