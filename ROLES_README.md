# Sistema de Gestión de Vacaciones - Vistas por Rol

## 🎯 Descripción General

El sistema tiene **tres roles diferentes** con permisos y vistas distintas:

---

## 👤 ROL: COLABORADOR / EMPLEADO

### Permisos:
- ✅ **Solicitar vacaciones**
- ✅ **Ver sus propias solicitudes**
- ✅ **Ver el estado de sus solicitudes**
- ✅ **Descargar documento de aprobación** (cuando sea aprobado)

### Vista del Dashboard:
- **Estadísticas**: Muestra solo sus solicitudes personales
- **Tabla**: Solo ve sus propias solicitudes de vacaciones
- **Acciones disponibles**:
  - Botón "Nueva Solicitud" para pedir vacaciones
  - "En revisión" para solicitudes pendientes
  - "Ver Documento" para solicitudes aprobadas
  - "Ver Detalles" para solicitudes rechazadas

### Funcionalidades:
1. Completar formulario de solicitud con:
   - Fecha de inicio
   - Fecha de fin
   - Motivo
   - Cálculo automático de días
2. Ver estado en tiempo real

---

## 👔 ROL: JEFE / MANAGER

### Permisos:
- ✅ **Ver solicitudes de su departamento**
- ✅ **Aprobar solicitudes**
- ✅ **Rechazar solicitudes**
- ✅ **Ver documento de aprobación**

### Vista del Dashboard:
- **Estadísticas**: Muestra solicitudes del departamento de Operaciones
- **Tabla**: Ve todas las solicitudes de su departamento
- **Columnas adicionales**: Departamento
- **Acciones disponibles**:
  - Botones "Aprobar" / "Rechazar" en solicitudes pendientes
  - "Ver Documento" para solicitudes aprobadas
  - "Ver Detalles" para solicitudes rechazadas

### Funcionalidades:
1. Revisar solicitudes del equipo
2. Tomar decisiones de aprobación/rechazo
3. Ver detalles completos de cada solicitud

---

## 🏢 ROL: RECURSOS HUMANOS (HR)

### Permisos:
- ✅ **Ver TODAS las solicitudes de la empresa**
- ✅ **Aprobar solicitudes**
- ✅ **Rechazar solicitudes**
- ✅ **Administrar documentos oficiales**
- ✅ **Vista completa de todos los departamentos**

### Vista del Dashboard:
- **Estadísticas**: Muestra todas las solicitudes de la empresa
- **Tabla**: Ve solicitudes de todos los departamentos
- **Columnas adicionales**: Departamento
- **Acciones disponibles**:
  - Botones "Aprobar" / "Rechazar" en solicitudes pendientes
  - "Ver Documento" para solicitudes aprobadas (con opción de impresión)
  - "Ver Detalles" para solicitudes rechazadas

### Funcionalidades:
1. Vista global de toda la empresa
2. Gestión completa de solicitudes
3. Generación de documentos oficiales
4. Control total del sistema

---

## 📄 Documento de Aprobación Oficial

Cuando una solicitud es **APROBADA**, se genera un documento formal que incluye:

### Contenido del Documento:
- 📋 **Encabezado**: Logo empresa, título, número de documento, fecha
- 👤 **Datos del Empleado**: Nombre, departamento, puesto
- 📅 **Detalles de Vacaciones**: 
  - Fecha de inicio
  - Fecha de fin
  - Total de días hábiles
- 📝 **Motivo de la solicitud**
- ⚖️ **Texto legal**: Derechos laborales y condiciones
- ✍️ **Sección de Firmas**:
  - Gerente de Recursos Humanos
  - Jefe de Operaciones
  - Directora General
- 📧 **Pie de página**: Contacto y dirección de la empresa

### Opciones:
- 🖨️ **Imprimir**: Genera PDF del documento
- ❌ **Cerrar**: Vuelve al dashboard

---

## 🔄 Flujo de Trabajo

1. **EMPLEADO** → Solicita vacaciones
2. **JEFE** → Revisa y aprueba/rechaza
3. **RRHH** → Supervisa y administra
4. **SISTEMA** → Genera documento oficial

---

## 🎨 Diferencias Visuales por Rol

### Colaborador:
- Mensaje: "Gestiona tus solicitudes de vacaciones"
- Tabla: 7 columnas (sin departamento)
- Botón prominente: "+ Nueva Solicitud de Vacaciones"

### Jefe:
- Mensaje: "Gestiona las solicitudes de vacaciones de tu equipo"
- Tabla: 8 columnas (con departamento)
- Botones de acción: Aprobar/Rechazar

### RRHH:
- Mensaje: "Administra todas las solicitudes de vacaciones de la empresa"
- Tabla: 8 columnas (con departamento)
- Vista completa de toda la organización

---

## 🔐 Usuarios de Prueba

```javascript
// Empleado
{ username: 'juan', password: 'juan123', name: 'Juan Pérez', role: 'employee' }

// Jefe
{ username: 'admin', password: 'admin123', name: 'María García', role: 'manager' }

// Recursos Humanos
{ username: 'hr', password: 'hr123', name: 'Pedro Martínez', role: 'hr' }
```

---

## ✨ Características del Sistema

- ✅ Vistas personalizadas por rol
- ✅ Filtrado automático de solicitudes
- ✅ Documento oficial profesional
- ✅ Diseño responsive
- ✅ Interfaz intuitiva
- ✅ Estadísticas en tiempo real
- ✅ Estados visuales (pendiente/aprobado/rechazado)

