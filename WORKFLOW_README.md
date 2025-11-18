# 📋 Flujo de Trabajo del Sistema de Gestión de Vacaciones

## 🎯 Visión General

Este documento describe el flujo completo y coherente del sistema de gestión de vacaciones, desde la creación hasta la aprobación o rechazo de solicitudes.

---

## 📊 Estados de las Solicitudes

### 1. **Pendiente** (⏳ Pending)
- Estado inicial cuando se crea una solicitud
- La solicitud está esperando revisión del jefe o RR.HH.
- El colaborador puede **modificar** o **cancelar** la solicitud

### 2. **Aprobada** (✓ Approved)
- La solicitud fue aprobada por un jefe o RR.HH.
- Se genera un documento oficial de autorización
- No se puede modificar ni cancelar

### 3. **Rechazada** (✗ Rejected)
- La solicitud fue rechazada con un motivo específico
- Se registra quién rechazó y por qué
- El colaborador puede ver el motivo del rechazo
- Puede crear una nueva solicitud con las correcciones sugeridas

### 4. **Cancelada** (⊘ Cancelled)
- El colaborador canceló su propia solicitud antes de ser procesada
- Solo se puede cancelar solicitudes en estado pendiente
- Se registra la cancelación en el historial

---

## 👤 Flujo del COLABORADOR / EMPLEADO

### Crear Nueva Solicitud

1. **Acceso**: Hacer clic en el botón "Nueva Solicitud" 
2. **Formulario**: Completar los siguientes datos:
   - **Tipo de vacaciones**: Seleccionar del menú desplegable
   - **Fecha de inicio**: Seleccionar fecha (no puede ser anterior a hoy)
   - **Fecha de fin**: Seleccionar fecha (debe ser posterior a la fecha de inicio)
   - **Motivo**: Describir la razón de la solicitud (máx. 500 caracteres)
3. **Validación**: El sistema calcula automáticamente los días solicitados
4. **Envío**: Hacer clic en "Enviar Solicitud"
5. **Confirmación**: La solicitud aparece en la tabla con estado "Pendiente"

### Modificar Solicitud Pendiente

1. **Identificar**: Buscar la solicitud en estado "Pendiente"
2. **Acceso**: Hacer clic en el botón de editar (✎)
3. **Modificar**: Cambiar los campos necesarios en el formulario
4. **Guardar**: Hacer clic en "Guardar Cambios"
5. **Historial**: Se registra la modificación en el historial

> ⚠️ **Importante**: Solo se pueden modificar solicitudes pendientes

### Cancelar Solicitud Pendiente

1. **Identificar**: Buscar la solicitud en estado "Pendiente"
2. **Acceso**: Hacer clic en el botón de cancelar (⊘)
3. **Confirmación**: Confirmar la cancelación en el diálogo
4. **Registro**: La solicitud cambia a estado "Cancelada"

> ⚠️ **Importante**: No se pueden cancelar solicitudes aprobadas o rechazadas

### Ver Documento de Aprobación

1. **Identificar**: Buscar solicitud con estado "Aprobada"
2. **Acceso**: Hacer clic en el botón de documento (📄)
3. **Visualizar**: Se abre el documento oficial de autorización
4. **Opciones**: Puede imprimir o cerrar el documento

### Ver Motivo de Rechazo

1. **Identificar**: Buscar solicitud con estado "Rechazada"
2. **Acceso**: Hacer clic en el botón de información (ℹ️)
3. **Ver Detalles**: 
   - Motivo del rechazo
   - Quién rechazó la solicitud
   - Fecha del rechazo
4. **Acción Sugerida**: Crear una nueva solicitud con las correcciones

---

## 👔 Flujo del JEFE / MANAGER

### Ver Solicitudes del Departamento

1. **Dashboard**: Automáticamente ve todas las solicitudes de su departamento (Operaciones)
2. **Filtrado**: Solo aparecen las solicitudes de su equipo
3. **Estadísticas**: Ve el resumen de solicitudes pendientes, aprobadas y rechazadas

### Aprobar Solicitud

1. **Identificar**: Buscar solicitud en estado "Pendiente"
2. **Revisar**: Verificar los detalles:
   - Empleado solicitante
   - Fechas y días solicitados
   - Motivo de la solicitud
   - Tipo de vacaciones
3. **Aprobar**: Hacer clic en el botón de aprobar (✓)
4. **Confirmación**: Revisar el resumen y confirmar
5. **Resultado**: 
   - La solicitud cambia a estado "Aprobada"
   - Se registra quién aprobó y cuándo
   - Se genera documento oficial
   - Se notifica al colaborador (simulado)

### Rechazar Solicitud

1. **Identificar**: Buscar solicitud en estado "Pendiente"
2. **Revisar**: Analizar si la solicitud puede ser aprobada
3. **Rechazar**: Hacer clic en el botón de rechazar (✗)
4. **Motivo**: **OBLIGATORIO** - Ingresar el motivo del rechazo:
   - Ejemplo: "Período de alta demanda operacional"
   - Ejemplo: "Conflicto con otras vacaciones programadas"
   - Ejemplo: "Se sugiere reprogramar para el próximo mes"
5. **Confirmación**: El sistema registra:
   - La solicitud cambia a estado "Rechazada"
   - Quién rechazó
   - Cuándo se rechazó
   - El motivo detallado
6. **Resultado**: El colaborador puede ver el motivo y crear una nueva solicitud

> 💡 **Buena Práctica**: Proporcionar motivos claros y constructivos para ayudar al colaborador a reprogramar

---

## 🏢 Flujo de RECURSOS HUMANOS (HR)

### Ver Todas las Solicitudes

1. **Dashboard**: Vista completa de TODAS las solicitudes de la empresa
2. **Filtrado**: Ve solicitudes de todos los departamentos
3. **Columnas Adicionales**: Departamento y tipo de vacaciones
4. **Estadísticas Globales**: Resumen de toda la empresa

### Aprobar Solicitud

- **Mismo proceso que el Jefe**
- **Alcance**: Puede aprobar solicitudes de cualquier departamento
- **Autoridad**: Aprobación final y oficial

### Rechazar Solicitud

- **Mismo proceso que el Jefe**
- **Alcance**: Puede rechazar solicitudes de cualquier departamento
- **Responsabilidad**: Debe proporcionar motivo claro

### Generar Documento Oficial

1. **Solicitudes Aprobadas**: Hacer clic en el botón de documento (📄)
2. **Visualización**: Se abre el documento oficial que incluye:
   - Encabezado con logo de la empresa
   - Número de documento único
   - Fecha de generación
   - Datos completos del empleado
   - Detalles de las vacaciones
   - Texto legal
   - Sección de firmas:
     - Gerente de Recursos Humanos
     - Jefe de Operaciones
     - Directora General
3. **Opciones**:
   - **Imprimir**: Genera versión para imprimir
   - **Cerrar**: Cierra el documento

---

## 📈 Historial y Trazabilidad

### Registro de Acciones

Cada solicitud mantiene un historial completo de todas las acciones:

1. **Creación**:
   - Acción: created
   - Usuario: Nombre del colaborador
   - Rol: Colaborador
   - Fecha y hora

2. **Modificación** (si aplica):
   - Acción: modified
   - Usuario: Nombre del colaborador
   - Rol: Colaborador
   - Fecha y hora

3. **Cancelación** (si aplica):
   - Acción: cancelled
   - Usuario: Nombre del colaborador
   - Rol: Colaborador
   - Fecha y hora

4. **Aprobación** (si aplica):
   - Acción: approved
   - Usuario: Nombre del aprobador
   - Rol: Jefe/RR.HH.
   - Fecha y hora

5. **Rechazo** (si aplica):
   - Acción: rejected
   - Usuario: Nombre del rechazador
   - Rol: Jefe/RR.HH.
   - Comentario: Motivo del rechazo
   - Fecha y hora

---

## 🔄 Flujo Completo Resumido

```
┌──────────────────────────────────────────────────────────────┐
│                    COLABORADOR                               │
│                                                              │
│  1. Crea Solicitud ──→ Estado: PENDIENTE                    │
│           │                                                  │
│           ├──→ Puede MODIFICAR                              │
│           └──→ Puede CANCELAR ──→ Estado: CANCELADA         │
└──────────────────────────────────────────────────────────────┘
                        │
                        ↓
┌──────────────────────────────────────────────────────────────┐
│                JEFE / RECURSOS HUMANOS                       │
│                                                              │
│  2. Revisa Solicitud (Estado: PENDIENTE)                    │
│           │                                                  │
│           ├──→ APROBAR ──→ Estado: APROBADA                 │
│           │       │                                          │
│           │       └──→ Genera Documento Oficial             │
│           │                                                  │
│           └──→ RECHAZAR (con motivo) ──→ Estado: RECHAZADA  │
│                   │                                          │
│                   └──→ Colaborador ve motivo                │
└──────────────────────────────────────────────────────────────┘
                        │
                        ↓
┌──────────────────────────────────────────────────────────────┐
│                    RESULTADO FINAL                           │
│                                                              │
│  • APROBADA: Documento disponible para imprimir             │
│  • RECHAZADA: Motivo visible, puede crear nueva solicitud   │
│  • CANCELADA: Registrada en historial                       │
└──────────────────────────────────────────────────────────────┘
```

---

## ✅ Mejores Prácticas

### Para Colaboradores:
- ✓ Planificar con anticipación
- ✓ Proporcionar motivos claros
- ✓ Verificar fechas antes de enviar
- ✓ Si es rechazada, leer el motivo antes de crear una nueva
- ✓ Solo cancelar si es absolutamente necesario

### Para Jefes:
- ✓ Revisar solicitudes rápidamente
- ✓ Proporcionar motivos claros al rechazar
- ✓ Ser constructivo en los comentarios
- ✓ Considerar la carga de trabajo del equipo
- ✓ Aprobar con confirmación consciente

### Para RR.HH.:
- ✓ Mantener vista global de todas las solicitudes
- ✓ Asegurar equidad en las aprobaciones
- ✓ Verificar cumplimiento de políticas
- ✓ Generar documentos oficiales correctamente
- ✓ Mantener registros organizados

---

## 🔒 Reglas de Negocio

1. **Fechas**:
   - No se puede solicitar vacaciones en fechas pasadas
   - La fecha de fin debe ser posterior a la fecha de inicio
   - Se calculan automáticamente los días hábiles

2. **Modificaciones**:
   - Solo el colaborador puede modificar su solicitud
   - Solo se pueden modificar solicitudes pendientes
   - Cada modificación se registra en el historial

3. **Cancelaciones**:
   - Solo el colaborador puede cancelar su solicitud
   - Solo se pueden cancelar solicitudes pendientes
   - Las cancelaciones son irreversibles

4. **Aprobaciones**:
   - Requieren confirmación explícita
   - Generan documento oficial automáticamente
   - No se pueden deshacer (requiere nueva solicitud)

5. **Rechazos**:
   - Requieren motivo obligatorio
   - Se registra quién rechazó y por qué
   - El colaborador puede ver el motivo completo

6. **Permisos**:
   - Colaboradores: Solo ven sus propias solicitudes
   - Jefes: Ven solicitudes de su departamento
   - RR.HH.: Ve todas las solicitudes de la empresa

---

## 🚀 Flujo de Trabajo Optimizado

Este sistema está diseñado para ser:

- **Intuitivo**: Cada acción tiene botones claros con íconos
- **Coherente**: Los estados fluyen lógicamente
- **Transparente**: Historial completo de todas las acciones
- **Flexible**: Permite modificaciones antes de aprobación
- **Responsable**: Cada acción se registra con quién y cuándo
- **Eficiente**: Proceso rápido con confirmaciones apropiadas

---

## 📞 Soporte

Para cualquier duda sobre el flujo de trabajo, consulte con el departamento de Recursos Humanos.

**Última actualización**: Noviembre 2025

