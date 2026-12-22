@echo off
cd /d "%~dp0"
title Update sounds
where node >nul 2>nul
if errorlevel 1 (
  echo This needs Node.js on this computer. Get it from nodejs.org, then try again.
) else if not exist node_modules\@breezystack (
  echo The folder "node_modules" is missing. Run: npm install
) else (
  node tools\sounds.mjs || echo Something went wrong. The old sounds are still in the game.
)
echo.
pause
