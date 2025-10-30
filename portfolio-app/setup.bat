@echo off
echo Setting up Portfolio Application...
echo.

echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo.
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo Creating environment file...
if not exist .env (
    copy .env.example .env
    echo Created .env file. Please edit it with your email credentials.
) else (
    echo .env file already exists.
)

cd ..

echo.
echo Setup complete!
echo.
echo To run the application:
echo 1. Edit backend/.env with your Gmail credentials
echo 2. Run 'npm run dev' for frontend (Terminal 1)
echo 3. Run 'cd backend && npm run dev' for backend (Terminal 2)
echo.
echo Frontend will be available at: http://localhost:5173
echo Backend will be available at: http://localhost:3001
echo.
pause

