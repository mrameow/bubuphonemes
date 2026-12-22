@echo off
cd /d "%~dp0"
title Update sounds
if exist "..\_tools\node\node.exe" set "PATH=%~dp0..\_tools\node;%PATH%"
where node >nul 2>nul
if errorlevel 1 (
  echo This needs Node.js. Open Claude in the games folder and type: get node ready
  goto end
)
if not exist node_modules\@breezystack (
  echo Getting ready. This is only needed once...
  call npm install
)
node tools\sounds.mjs || echo Something went wrong. The old sounds are still in the game.
:end
echo.
pause
