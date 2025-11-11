# Sistema de Gestión de Vacaciones - MVP

## 📋 Descripción
Sistema MVP para automatizar la gestión de vacaciones de empleados. Diseñado para empresas que aún no cuentan con un sistema automatizado para que sus colaboradores gestionen sus períodos vacacionales.

## 🎯 Características Principales

### Inicio de Sesión
- Autenticación con diferentes roles de usuario
- 3 tipos de usuarios: Admin, Manager y Empleado

### Dashboard
- Vista de estadísticas generales de solicitudes
- Tabla de solicitudes de vacaciones
- Estados: Pendiente, Aprobado, Rechazado
- Acciones según el rol del usuario

## 👥 Credenciales de Prueba

### Administrador
- **Email:** admin@empresa.com
- **Contraseña:** admin123
- **Permisos:** Gestión completa del sistema

### Manager
- **Email:** manager@empresa.com
- **Contraseña:** manager123
- **Permisos:** Aprobar/Rechazar solicitudes

### Empleado
- **Email:** empleado@empresa.com
- **Contraseña:** empleado123
- **Permisos:** Crear y ver sus propias solicitudes

## 🚀 Cómo Iniciar

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm start
```

3. Abrir en el navegador: http://localhost:3000

## 📊 Datos Hardcoded

Este MVP utiliza datos estáticos (hardcoded) para la demostración:

- **Usuarios:** 3 usuarios con diferentes roles
- **Solicitudes:** 3 solicitudes de ejemplo con diferentes estados
- **Estadísticas:** Calculadas automáticamente

## 🎨 Stack Tecnológico

- **Frontend:** React 19.2.0
- **Estilos:** CSS3 (sin librerías externas)
- **Estado:** React Hooks (useState)

## 📱 Funcionalidades Implementadas

✅ Inicio de sesión con validación
✅ Dashboard dinámico según rol de usuario
✅ Visualización de solicitudes de vacaciones
✅ Estadísticas en tiempo real
✅ Diseño responsive
✅ Interfaz moderna y amigable

## 🔮 Próximas Funcionalidades (Post-MVP)

- Creación de nuevas solicitudes
- Aprobación/Rechazo funcional
- Integración con backend (API REST)
- Base de datos real
- Notificaciones
- Historial de solicitudes
- Exportación de reportes
- Calendario de vacaciones

## 📝 Notas para la Demostración

- Los datos son estáticos y se reinician al recargar la página
- Las acciones de aprobar/rechazar aún no tienen funcionalidad
- El botón "Nueva Solicitud" es visual (pendiente de implementar)
- Ideal para mostrar a clientes potenciales y validar el concepto

## 🎬 Flujo de Demostración Sugerido

1. Mostrar pantalla de login con credenciales visibles
2. Iniciar sesión como Empleado para mostrar vista básica
3. Cerrar sesión e ingresar como Manager para mostrar permisos de aprobación
4. Cerrar sesión e ingresar como Admin para mostrar vista completa
5. Resaltar las estadísticas y tabla de solicitudes

## 💡 Valor para el Cliente

- **Ahorro de tiempo:** Automatiza un proceso manual
- **Transparencia:** Todos pueden ver el estado de sus solicitudes
- **Trazabilidad:** Historial completo de aprobaciones
- **Accesibilidad:** Disponible desde cualquier dispositivo
- **Escalable:** Fácil de expandir con nuevas funcionalidades

---

**Desarrollado como MVP para demostración a empresas**

