@echo off
setlocal
cd /d "%~dp0"
if exist "%ProgramFiles%\nodejs\node.exe" set "PATH=%ProgramFiles%\nodejs;%PATH%"

where node.exe >nul 2>&1
if errorlevel 1 goto need_node
where npm.cmd >nul 2>&1
if errorlevel 1 goto need_node
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) < 22 ? 1 : 0)"
if errorlevel 1 goto need_node

if not exist "node_modules\.bin\next.cmd" (
    call npm.cmd install --prefer-offline --no-audit --no-fund
    if errorlevel 1 goto install_failed
)

echo Open http://localhost:3000 once Next.js says it is ready.
call npm.cmd run dev
if errorlevel 1 goto server_failed
exit /b 0

:need_node
echo Install Node.js 22 or newer from https://nodejs.org/en/download.
echo After installing, close this window and double-click Start Invitation.cmd again.
pause
exit /b 1

:install_failed
echo Dependency installation failed. See the npm error above.
pause
exit /b 1

:server_failed
echo The development server stopped with an error. See the Next.js output above.
pause
exit /b 1
