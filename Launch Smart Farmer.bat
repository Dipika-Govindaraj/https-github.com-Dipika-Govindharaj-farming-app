@echo off
TITLE Smart Farming Assistant - Mobile Server
SETLOCAL EnableDelayedExpansion

:: --- CONFIGURATION ---
set "PORT=8000"
set "ALT_PORT=5000"

:: --- GET IP ADDRESS ---
echo Scanning for local IP address...
set "IP=0.0.0.0"
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set "temp_ip=%%a"
    set "temp_ip=!temp_ip: =!"
    :: Skip virtual adapter IPs if possible (common with Docker/VMs)
    echo !temp_ip! | findstr /v "172.18. 172.19. 172.20. 192.168.56." >nul
    if !ERRORLEVEL! equ 0 (
        set "IP=!temp_ip!"
    )
)

if "%IP%"=="0.0.0.0" (
    :: Fallback to the first one found if filtering failed
    for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
        set "IP=%%a"
        set "IP=!IP: =!"
        goto :found_ip
    )
)
:found_ip

set "PC_URL=http://localhost:%PORT%"
set "MOBILE_URL=http://%IP%:%PORT%"

cls
echo ============================================================
echo           SMART FARMING ASSISTANT - MOBILE ACCESS
echo ============================================================
echo.
echo  [1] PC Access:     %PC_URL%
echo  [2] MOBILE Access: %MOBILE_URL%
echo.
echo  ------------------------------------------------------------
echo  IMPORTANT FOR MOBILE ACCESS:
echo  1. Your phone MUST be on the same Wi-Fi: "%IP%"
echo  2. Windows Firewall must allow the connection.
echo  3. Ensure your Wi-Fi is set to "PRIVATE" not "Public".
echo  ------------------------------------------------------------
echo.

:: Kill any existing processes on the port
echo Cleaning up existing processes on port %PORT%...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%PORT% ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1

:: Try to start the server
echo Starting the server...
echo.

:: Option 1: Node.js (Best for networking)
where npx >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [OK] Using Node.js (npx serve)
    start "" "%PC_URL%"
    npx -y serve -p %PORT% .
    goto :EOF
)

:: Option 2: Python (Standard)
where python >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [OK] Using Python
    start "" "%PC_URL%"
    python -m http.server %PORT%
    goto :EOF
)

:: Option 3: Python (py launcher)
where py >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [OK] Using Python Launcher
    start "" "%PC_URL%"
    py -m http.server %PORT%
    goto :EOF
)

echo.
echo [ERROR] No Python or Node.js installation found!
echo Please install one of them to run this app.
pause
