@echo off
REM Route Optimizer Website - Windows Setup Script

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     Route Optimizer Website - Setup ^& Installation         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check Node.js installation
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js v14 or higher.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version

echo ✓ npm found:
npm --version

echo.
echo ─────────────────────────────────────────────────────────────
echo Installing dependencies...
echo ─────────────────────────────────────────────────────────────

call npm install

if errorlevel 1 (
    echo.
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✓ Dependencies installed successfully!
echo.

echo ═════════════════════════════════════════════════════════════
echo ✓ Setup Complete!
echo ═════════════════════════════════════════════════════════════
echo.
echo Available commands:
echo.
echo   npm run dev     - Start development server (http://localhost:3000)
echo   npm run build   - Create production build
echo   npm run preview - Preview production build
echo.
echo Start development:
echo   npm run dev
echo.
pause
