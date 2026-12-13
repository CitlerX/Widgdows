@echo off
title Installing Widgdows
set "DEST=%LOCALAPPDATA%\Programs\Widgdows"
echo Installing Widgdows to %DEST% ...
taskkill /f /im Widgdows.exe >nul 2>&1
mkdir "%DEST%" 2>nul
xcopy /E /I /Y /Q "%~dp0*" "%DEST%\" >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%DEST%\shortcuts.ps1" add "%DEST%"
echo.
echo Done! Widgdows is installed and starting now. You will also find it on your desktop and in the Start menu.
start "" "%DEST%\Widgdows.exe"
timeout /t 4 >nul
