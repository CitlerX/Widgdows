@echo off
set "DEST=%LOCALAPPDATA%\Programs\Widgdows"
taskkill /f /im Widgdows.exe >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -File "%DEST%\shortcuts.ps1" remove "%DEST%"
cd /d "%TEMP%"
rmdir /s /q "%DEST%" 2>nul
echo Widgdows has been removed. Your settings are still in %APPDATA%\Widgdows (delete that folder to remove them too).
pause
