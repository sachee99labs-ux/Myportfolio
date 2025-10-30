@echo off
echo Starting Portfolio Application...
echo.

echo Frontend will start on http://localhost:5173
echo Backend will start on http://localhost:3001
echo.
echo Press Ctrl+C to stop both servers
echo.

start "Frontend" cmd /k "npm run dev"
timeout /t 2 /nobreak >nul
start "Backend" cmd /k "cd backend && npm run dev"
