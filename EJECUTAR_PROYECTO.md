# 🚀 Guía de Ejecución del Proyecto

## Sistema de Gestión de Vacaciones

### 📋 Prerrequisitos

Asegúrate de tener instalado:
- Node.js (versión 14 o superior)
- Yarn (versión 1.22 o superior)

### 🏃‍♂️ Cómo ejecutar el proyecto

#### Opción 1: Usando Yarn (Recomendado)

```bash
# Navegar al directorio del proyecto
cd C:\WorkSpace\DBMS\dbms

# Instalar dependencias (primera vez)
yarn install

# Iniciar el proyecto
yarn start
```

#### Opción 2: Comandos paso a paso para PowerShell

```powershell
cd C:\WorkSpace\DBMS\dbms
yarn install
yarn start
```

### 🌐 Acceso a la aplicación

Una vez iniciado el proyecto, se abrirá automáticamente en tu navegador:
- **URL**: http://localhost:3000

### 👥 Credenciales de prueba

#### 🔑 Administrador
- **Email**: admin@empresa.com
- **Contraseña**: admin123
- **Permisos**: Acceso completo al sistema

#### 👔 Manager/Jefe
- **Email**: manager@empresa.com
- **Contraseña**: manager123
- **Permisos**: Aprobar/rechazar solicitudes de su departamento

#### 👤 Empleado
- **Email**: empleado@empresa.com
- **Contraseña**: empleado123
- **Permisos**: Crear, modificar y cancelar sus propias solicitudes

### ✨ Funcionalidades disponibles

#### Para Empleados:
- ✅ Solicitar vacaciones con diferentes tipos
- ✏️ Modificar solicitudes pendientes
- ❌ Cancelar solicitudes
- 📊 Ver historial de solicitudes

#### Para Managers:
- ✅ Aprobar solicitudes de su departamento
- ❌ Rechazar solicitudes con justificación
- 📋 Ver todas las solicitudes del departamento
- 📊 Estadísticas del equipo

#### Para Recursos Humanos:
- 👁️ Ver todas las solicitudes de la empresa
- ✅ Aprobar cualquier solicitud
- ❌ Rechazar solicitudes
- 📄 Generar documentos de aprobación
- 📊 Estadísticas generales

### 🎨 Características del diseño

- 🎨 Interfaz moderna y responsive
- 🌈 Gradientes y animaciones suaves
- 📱 Optimizado para móviles y tablets
- 🖨️ Documentos imprimibles de aprobación
- ⚡ Feedback visual inmediato
- 🎭 Diferentes vistas según el rol del usuario

### 🛠️ Comandos disponibles

```bash
# Iniciar en modo desarrollo
yarn start

# Ejecutar tests
yarn test

# Crear build de producción
yarn build

# Analizar el bundle
yarn build --stats
```

### 🐛 Solución de problemas

#### El proyecto no inicia
```bash
# Limpiar cache y reinstalar
rm -rf node_modules
rm package-lock.json
yarn install
yarn start
```

#### Error de puerto ocupado
```bash
# El proyecto usa el puerto 3000 por defecto
# Si está ocupado, puedes especificar otro:
set PORT=3001 && yarn start
```

### 📚 Estructura del proyecto

```
dbms/
├── public/              # Archivos públicos
├── src/
│   ├── components/      # Componentes React
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── VacationRequestDialog.js
│   │   └── VacationApprovalDocument.js
│   ├── styles/         # Archivos CSS
│   │   ├── Login.css
│   │   ├── Dashboard.css
│   │   ├── VacationRequestDialog.css
│   │   └── VacationApprovalDocument.css
│   ├── App.js          # Componente principal
│   ├── App.css         # Estilos globales
│   └── index.js        # Punto de entrada
└── package.json        # Dependencias y scripts
```

### 🎯 Próximos pasos

1. Ejecutar `yarn start` para iniciar el proyecto
2. Probar con diferentes roles de usuario
3. Explorar todas las funcionalidades
4. Revisar los documentos de aprobación generados

### 📞 Soporte

Si encuentras algún problema, verifica:
- ✅ Node.js está instalado correctamente
- ✅ Yarn está instalado y actualizado
- ✅ El puerto 3000 está disponible
- ✅ No hay errores en la consola del navegador

---

**¡Disfruta usando el Sistema de Gestión de Vacaciones!** 🎉

