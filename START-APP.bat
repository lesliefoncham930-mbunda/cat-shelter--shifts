@echo off
title Cat Shelter Shifts
cd /d "%~dp0"
echo.
echo  === Cat Shelter Shifts ===
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo  Node.js is not installed. Install the LTS version from https://nodejs.org
  echo  then restart your laptop and double-click this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo  First run: installing packages. This takes 1-3 minutes...
  call npm install
  if errorlevel 1 (
    echo  npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo.
echo  Starting the app. Scan the QR code with Expo Go on your phone.
echo  Press Ctrl+C to stop.
echo.
call npx expo start --clear %*
pause
