@echo off
rem Rebuilds the AKAD web app from ..\akad-app into app\ (the site is served at /akad-web/).
rem   update-app.bat        then commit and push: GitHub Pages publishes it in about a minute.
cd /d "%~dp0"
set PATH=F:\garzen\tools\flutter\bin;F:\garzen\tools\git\cmd;%PATH%
pushd ..\akad-app || exit /b 1
call flutter build web --release --no-wasm-dry-run --base-href /akad-web/app/ || (popd & exit /b 1)
popd
if exist app rmdir /s /q app
xcopy /e /i /q ..\akad-app\build\web app >nul || exit /b 1
echo app\ updated from akad-app. Commit and push to publish.
