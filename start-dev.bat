@echo off
rem Start osuccgate in Wails dev (preview) mode using a temporary DB.
rem Double-click this file or run it from any folder.
rem Equivalent to:
rem   $env:OSUCCGATE_DB_PATH = "$env:TEMP\osuccgate-dev.db"
rem   cd osuccgate
rem   wails dev
setlocal

rem Use a temporary DB so that development does not touch real data.
set "OSUCCGATE_DB_PATH=%TEMP%\osuccgate-dev.db"

rem Move to the osuccgate folder next to this bat file (works from any current directory).
if not exist "%~dp0osuccgate\wails.json" echo [ERROR] osuccgate project folder not found: %~dp0osuccgate & pause & exit /b 1
cd /d "%~dp0osuccgate"

where wails >nul 2>&1
if errorlevel 1 echo [ERROR] wails command not found. Install: go install github.com/wailsapp/wails/v2/cmd/wails@latest & pause & exit /b 1

echo OSUCCGATE_DB_PATH=%OSUCCGATE_DB_PATH%
echo Starting: wails dev
call wails dev
set "WAILS_EXIT=%ERRORLEVEL%"

if not "%WAILS_EXIT%"=="0" echo [ERROR] wails dev exited with code %WAILS_EXIT% & pause
endlocal & exit /b %WAILS_EXIT%
