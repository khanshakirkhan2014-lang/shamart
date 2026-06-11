@echo off
REM SHA MART E-COMMERCE - SETUP SCRIPT FOR WINDOWS
REM Automated setup for professional e-commerce platform

echo.
echo ╔════════════════════════════════════════════════╗
echo ║   🛍️  SHA MART E-COMMERCE V2.0 SETUP         ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js detected: %NODE_VERSION%
echo ✅ npm detected: %NPM_VERSION%
echo.

REM Check if MongoDB is installed
where mongod >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ MongoDB detected
) else (
    echo ⚠️  MongoDB not found locally
    echo 💡 Using MongoDB Atlas? Update MONGODB_URI in .env
    echo 💡 Or install MongoDB from https://www.mongodb.com/try/download/community
)
echo.

REM Install dependencies
echo 📥 Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ✅ .env file created
    echo ⚠️  Please edit .env with your configuration
) else (
    echo ✅ .env file already exists
)
echo.

REM Display next steps
echo ╔════════════════════════════════════════════════╗
echo ║         SETUP COMPLETE! 🎉                    ║
echo ╚════════════════════════════════════════════════╝
echo.
echo 📝 Next Steps:
echo.
echo 1️⃣  Edit .env file with your configuration:
echo    - MONGODB_URI: Your MongoDB connection string
echo    - JWT_SECRET: Your secret key
echo    - PORT: Server port (default: 5000)
echo.
echo 2️⃣  Start MongoDB (if using local):
echo    - Open MongoDB compass or terminal
echo    - mongod
echo.
echo 3️⃣  Start the server:
echo    - Production: npm start
echo    - Development: npm run dev
echo.
echo 4️⃣  Open in browser:
echo    - http://localhost:5000
echo.
echo 📚 Full documentation available in README.md
echo.
pause
