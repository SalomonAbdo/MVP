where yarn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Yarn no esta instalado.
    echo Por favor, instala Yarn desde: https://yarnpkg.com/
    pause
    exit /b 1
)

echo Yarn encontrado!
echo.
echo Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias por primera vez...
    call yarn install
)

echo.
echo ============================================
echo   Iniciando aplicacion en http://localhost:3000
echo   Presiona Ctrl+C para detener el servidor
echo ============================================
echo.

call yarn start

pause
@echo off
echo ============================================
echo   Sistema de Gestion de Vacaciones
echo   Iniciando proyecto con Yarn...
echo ============================================
echo.

cd /d "%~dp0"

echo Verificando instalacion de Yarn...

