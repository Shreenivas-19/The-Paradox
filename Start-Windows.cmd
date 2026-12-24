@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto plainpython
py -3 server.py
if errorlevel 1 goto basic
exit /b
:plainpython
where python >nul 2>nul
if errorlevel 1 goto basic
python server.py
if errorlevel 1 goto basic
exit /b
:basic
echo Could not start Python. Opening browser-only mode.
start "" "%~dp0dist\index.html"
pause
