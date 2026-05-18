#!/usr/bin/env pwsh
# Setup script for Windows PowerShell
# This script sets up both backend and frontend

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Project Manager - Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $node_version = node --version
    Write-Host "Node.js version: $node_version" -ForegroundColor Green
} catch {
    Write-Host "Error: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Step 1: Installing frontend dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to install frontend dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 2: Setting up backend..." -ForegroundColor Yellow
Set-Location server

Write-Host ""
Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to install backend dependencies" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Write-Host ""
Write-Host "Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to generate Prisma client" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Write-Host ""
Write-Host "Setting up database..." -ForegroundColor Yellow
npx prisma migrate dev --name init
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to migrate database" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Set-Location ..

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Green
Write-Host ""
Write-Host "Option 1: Start both servers at once" -ForegroundColor Yellow
Write-Host "  npm run dev:all" -ForegroundColor Cyan
Write-Host ""
Write-Host "Option 2: Start servers in separate terminals" -ForegroundColor Yellow
Write-Host "  Terminal 1 (Backend):" -ForegroundColor Cyan
Write-Host "    cd server" -ForegroundColor Cyan
Write-Host "    npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Terminal 2 (Frontend):" -ForegroundColor Cyan
Write-Host "    npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Then open: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
