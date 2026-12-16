@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 22 LTS or a compatible newer LTS first. & pause & exit /b 1)
where npm >nul 2>&1 || (echo npm not found. & pause & exit /b 1)
if not exist .env.local copy .env.example .env.local >nul
if exist .next rmdir /s /q .next
if exist package-lock.json (call npm ci) else (call npm install)
if errorlevel 1 (echo Dependency installation failed. Check the npm error above. & pause & exit /b 1)
echo Open http://localhost:3000 after Next.js reports Ready.
call npm run dev
pause
