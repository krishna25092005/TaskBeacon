@echo off
REM Setup script for Windows (Command Prompt)
REM This script sets up both backend and frontend

echo.
echo ========================================
echo  Project Manager - Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Step 1: Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo Error: Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Setting up backend...
cd server

echo.
echo Installing backend dependencies...
call npm install
if errorlevel 1 (
    echo Error: Failed to install backend dependencies
    cd ..
    pause
    exit /b 1
)

echo.
echo Generating Prisma client...
call npx prisma generate
if errorlevel 1 (
    echo Error: Failed to generate Prisma client
    cd ..
    pause
    exit /b 1
)

echo.
echo Setting up database...
call npx prisma migrate dev --name init
if errorlevel 1 (
    echo Error: Failed to migrate database
    cd ..
    pause
    exit /b 1
)

cd ..

echo.
echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo To start the application:
echo.
echo Option 1: Start both servers at once (requires concurrently)
echo   npm run dev:all
echo.
echo Option 2: Start servers in separate terminals
echo   Terminal 1 (Backend):
echo     cd server
echo     npm run dev
echo.
echo   Terminal 2 (Frontend):
echo     npm run dev
echo.
echo Then open: http://localhost:5173
echo.
pause
