@echo off
echo ========================================
echo   Sistema de Gestion de Vacaciones
echo   Iniciando servidor de desarrollo...
echo ========================================
echo.

cd /d "%~dp0"

if not exist "node_modules" (
    echo [ERROR] No se encontro la carpeta node_modules
    echo Ejecutando npm install...
    echo.
    call npm install
    echo.
)

echo [INFO] Iniciando servidor React...
echo.
echo Credenciales de prueba:
echo.
echo RR.HH.:         rrhh@empresa.com / rrhh123
echo Jefe Operac.:   jefe.operaciones@empresa.com / manager123
echo Jefe Ventas:    jefe.ventas@empresa.com / manager123
echo Jefe IT:        jefe.it@empresa.com / manager123
echo Empleado:       juan.perez@empresa.com / empleado123
echo.
echo Ver archivo GUIA_PRUEBAS_CORRELACION.md para mas detalles
echo.
echo ========================================

call npm start

pause

