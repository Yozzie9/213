@echo off
title GitHub Login for Portfolio Upload
"%LOCALAPPDATA%\Programs\GitHub CLI\bin\gh.exe" auth login --hostname github.com --git-protocol https --web
echo.
if errorlevel 1 (
  echo GitHub login did not complete. Follow the instructions above.
) else (
  echo GitHub authorization completed. You can close this window.
)
pause
