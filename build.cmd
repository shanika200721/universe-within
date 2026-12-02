@echo off
rem Builds the finished website into the "public" folder.
setlocal
cd /d "%~dp0"
set "DART=%~dp0.tools\dart-sdk\bin\dart.exe"
if not exist "%DART%" set "DART=dart"
set "PUB_CACHE=%~dp0.tools\pub-cache"

call "%DART%" pub get || goto failed
if not exist public mkdir public
xcopy web public /E /I /Y /Q /EXCLUDE:build-exclude.txt >nul || goto failed
call "%DART%" compile js -O2 --no-source-maps -o public\main.dart.js web\main.dart || goto failed
del public\main.dart.js.deps 2>nul

echo.
echo Done. Open public\index.html to see the site.
if not "%1"=="nopause" pause
exit /b 0

:failed
echo.
echo The build did not finish. The message above says why.
if not "%1"=="nopause" pause
exit /b 1
