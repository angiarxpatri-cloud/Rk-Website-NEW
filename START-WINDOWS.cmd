@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 22 LTS or a compatible newer LTS first. & pause & exit /b 1)
where npm >nul 2>&1 || (echo npm not found. & pause & exit /b 1)
if not exist .env.local copy .env.example .env.local >nul
node -e "const f=require('fs');try{process.exit(f.statSync('node_modules/.package-lock.json').mtimeMs>=f.statSync(f.existsSync('package-lock.json')?'package-lock.json':'package.json').mtimeMs?0:1)}catch{process.exit(1)}"
if not errorlevel 1 goto run
if exist .next rmdir /s /q .next
if exist package-lock.json (call npm ci) else (call npm install)
if errorlevel 1 (echo Dependency installation failed. Check the npm error above. & pause & exit /b 1)
:run
echo Open the Local address shown below after Next.js reports Ready.
call npm run dev
pause
