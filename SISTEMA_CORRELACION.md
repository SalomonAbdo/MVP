# 🔗 Sistema de Correlación de Solicitudes por Perfil de Usuario

## 📋 Resumen

Se ha implementado un sistema completo de correlación de solicitudes de vacaciones basado en el perfil y departamento de cada usuario. Cada rol tiene acceso solo a las solicitudes que le corresponden según su nivel de autoridad y área de responsabilidad.

---

## 👥 Usuarios del Sistema

### 📊 Estructura Organizacional

```
EMPRESA
├── Recursos Humanos (RR.HH.)
│   └── María González (Jefe de RR.HH.)
│
├── Departamento de Operaciones
│   ├── Roberto Sánchez (Jefe de Departamento)
│   ├── Juan Pérez (Colaborador)
│   └── Carlos López (Colaborador)
│
├── Departamento de Ventas
│   ├── Laura Ramírez (Jefe de Departamento)
│   ├── Ana Martínez (Colaboradora)
│   └── Pedro García (Colaborador)
│
└── Departamento de Tecnología
    ├── Carlos Mendoza (Jefe de Departamento)
    ├── Lucía Torres (Desarrolladora)
    └── Miguel Silva (Desarrollador)
```

### 🔑 Credenciales de Acceso

| Email | Password | Rol | Nombre | Departamento |
|-------|----------|-----|--------|--------------|
| `rrhh@empresa.com` | `rrhh123` | RR.HH. | María González | Recursos Humanos |
| `jefe.operaciones@empresa.com` | `manager123` | Manager | Roberto Sánchez | Operaciones |
| `jefe.ventas@empresa.com` | `manager123` | Manager | Laura Ramírez | Ventas |
| `jefe.it@empresa.com` | `manager123` | Manager | Carlos Mendoza | Tecnología |
| `juan.perez@empresa.com` | `empleado123` | Employee | Juan Pérez | Operaciones |
| `carlos.lopez@empresa.com` | `empleado123` | Employee | Carlos López | Operaciones |
| `ana.martinez@empresa.com` | `empleado123` | Employee | Ana Martínez | Ventas |
| `pedro.garcia@empresa.com` | `empleado123` | Employee | Pedro García | Ventas |
| `lucia.torres@empresa.com` | `empleado123` | Employee | Lucía Torres | Tecnología |
| `miguel.silva@empresa.com` | `empleado123` | Employee | Miguel Silva | Tecnología |

---

## 🔒 Sistema de Permisos por Rol

### 👨‍💼 1. Recursos Humanos (RR.HH.)

**Acceso**: ✅ **TOTAL** - Ve todas las solicitudes de toda la empresa

**Permisos**:
- ✅ Ver todas las solicitudes de todos los departamentos
- ✅ Ver estadísticas globales de la empresa
- ✅ Aprobar solicitudes (funcionalidad futura)
- ✅ Rechazar solicitudes (funcionalidad futura)
- ✅ Generar reportes globales

**Filtro de solicitudes**:
```javascript
// RR.HH. ve TODO
return vacationRequests; // Sin filtros
```

**Vista en Dashboard**:
- 📊 Total Solicitudes: Todas las de la empresa
- ⏳ Pendientes: Todas las pendientes
- ✓ Aprobadas: Todas las aprobadas
- ✗ Rechazadas: Todas las rechazadas

**Ejemplo de solicitudes visibles**:
- ✅ 9 solicitudes totales (de todos los departamentos)
- Operaciones: 3 solicitudes
- Ventas: 3 solicitudes
- Tecnología: 3 solicitudes

---

### 👔 2. Jefe de Departamento (Manager)

**Acceso**: ✅ **DEPARTAMENTAL** - Ve solo las solicitudes de su departamento

**Permisos**:
- ✅ Ver solicitudes de empleados de su departamento
- ✅ Aprobar solicitudes de su equipo
- ✅ Rechazar solicitudes de su equipo
- ✅ Ver estadísticas del departamento
- ❌ No ve solicitudes de otros departamentos

**Filtro de solicitudes**:
```javascript
// Managers solo ven su departamento
return vacationRequests.filter(req => req.department === user.department);
```

**Ejemplos por Departamento**:

#### Roberto Sánchez (Jefe de Operaciones)
**Ve**:
- Juan Pérez - Solicitud de 14 días (Pendiente)
- Carlos López - Solicitud de 3 días (Rechazada)
- Carlos López - Solicitud de 3 días (Aprobada)

**NO ve**:
- ❌ Solicitudes de Ventas
- ❌ Solicitudes de Tecnología

#### Laura Ramírez (Jefe de Ventas)
**Ve**:
- Ana Martínez - Solicitud de 5 días (Aprobada)
- Pedro García - Solicitud de 11 días (Pendiente)
- Ana Martínez - Solicitud de 3 días (Pendiente)

**NO ve**:
- ❌ Solicitudes de Operaciones
- ❌ Solicitudes de Tecnología

#### Carlos Mendoza (Jefe de IT)
**Ve**:
- Lucía Torres - Solicitud de 10 días (Pendiente)
- Miguel Silva - Solicitud de 3 días (Aprobada)
- Lucía Torres - Solicitud de 2 días (Cancelada)

**NO ve**:
- ❌ Solicitudes de Operaciones
- ❌ Solicitudes de Ventas

---

### 👨‍💻 3. Empleado (Employee)

**Acceso**: ✅ **PERSONAL** - Ve solo sus propias solicitudes

**Permisos**:
- ✅ Ver sus propias solicitudes
- ✅ Crear nuevas solicitudes
- ✅ Editar solicitudes pendientes
- ✅ Cancelar solicitudes pendientes
- ✅ Ver documentos de aprobación de sus solicitudes aprobadas
- ❌ No ve solicitudes de otros empleados
- ❌ No puede aprobar/rechazar solicitudes

**Filtro de solicitudes**:
```javascript
// Empleados solo ven sus propias solicitudes
return vacationRequests.filter(req => req.employeeName === user.name);
```

**Ejemplos por Empleado**:

#### Juan Pérez (Operaciones)
**Ve**:
- 1 solicitud de 14 días (Pendiente)

**NO ve**:
- ❌ Solicitudes de Carlos López
- ❌ Solicitudes de otros departamentos

#### Carlos López (Operaciones)
**Ve**:
- 1 solicitud de 3 días (Rechazada)
- 1 solicitud de 3 días (Aprobada)

**NO ve**:
- ❌ Solicitudes de Juan Pérez
- ❌ Solicitudes de otros departamentos

#### Ana Martínez (Ventas)
**Ve**:
- 1 solicitud de 5 días (Aprobada)
- 1 solicitud de 3 días (Pendiente)

**NO ve**:
- ❌ Solicitudes de Pedro García
- ❌ Solicitudes de otros departamentos

---

## 📊 Solicitudes en el Sistema

### Total: 9 Solicitudes

#### 🏭 Operaciones (3 solicitudes)

| ID | Empleado | Días | Estado | Fechas |
|----|----------|------|--------|--------|
| 1 | Juan Pérez | 14 | ⏳ Pendiente | 01-15 Dic 2025 |
| 2 | Carlos López | 3 | ✗ Rechazada | 10-12 Dic 2025 |
| 3 | Carlos López | 3 | ✓ Aprobada | 25-27 Nov 2025 |

#### 💼 Ventas (3 solicitudes)

| ID | Empleado | Días | Estado | Fechas |
|----|----------|------|--------|--------|
| 4 | Ana Martínez | 5 | ✓ Aprobada | 20-25 Nov 2025 |
| 5 | Pedro García | 11 | ⏳ Pendiente | 20-31 Dic 2025 |
| 6 | Ana Martínez | 3 | ⏳ Pendiente | 10-12 Ene 2026 |

#### 💻 Tecnología (3 solicitudes)

| ID | Empleado | Días | Estado | Fechas |
|----|----------|------|--------|--------|
| 7 | Lucía Torres | 10 | ⏳ Pendiente | 23 Dic - 02 Ene |
| 8 | Miguel Silva | 3 | ✓ Aprobada | 22-24 Nov 2025 |
| 9 | Lucía Torres | 2 | ⊘ Cancelada | 28-29 Nov 2025 |

---

## 🔄 Flujo de Correlación

### 1️⃣ Usuario Inicia Sesión
```javascript
// Login.js - Usuario se autentica
const user = {
  id: 5,
  name: 'Juan Pérez',
  role: 'employee',
  department: 'Operaciones',
  position: 'Colaborador'
};
```

### 2️⃣ Dashboard Recibe el Objeto User
```javascript
const Dashboard = ({ user, onLogout }) => {
  // user contiene toda la información del usuario autenticado
}
```

### 3️⃣ Se Aplica el Filtro Correspondiente
```javascript
const getFilteredRequests = () => {
  if (user.role === 'employee') {
    // Filtro por nombre del empleado
    return vacationRequests.filter(req => req.employeeName === user.name);
  } else if (user.role === 'manager') {
    // Filtro por departamento del jefe
    return vacationRequests.filter(req => req.department === user.department);
  } else if (user.role === 'hr') {
    // Sin filtro - todas las solicitudes
    return vacationRequests;
  }
  return [];
};
```

### 4️⃣ Se Calculan las Estadísticas Filtradas
```javascript
const stats = {
  total: filteredRequests.length,
  pending: filteredRequests.filter(r => r.status === 'pending').length,
  approved: filteredRequests.filter(r => r.status === 'approved').length,
  rejected: filteredRequests.filter(r => r.status === 'rejected').length,
  cancelled: filteredRequests.filter(r => r.status === 'cancelled').length
};
```

### 5️⃣ Se Muestra Solo lo que Corresponde
```javascript
// La tabla solo muestra las solicitudes filtradas
filteredRequests.map(request => <RequestRow request={request} />)
```

---

## 🎯 Casos de Uso

### Caso 1: Empleado Crea Solicitud
```javascript
// Juan Pérez crea una solicitud
const newRequest = {
  ...formData,
  employeeName: 'Juan Pérez',
  employeeId: 5,
  department: 'Operaciones',  // Tomado de user.department
  position: 'Colaborador',    // Tomado de user.position
  status: 'pending'
};

// La solicitud queda correlacionada:
// - El empleado la ve en su panel
// - El jefe de Operaciones la ve en su panel
// - RR.HH. la ve en su panel
```

### Caso 2: Jefe Aprueba Solicitud
```javascript
// Roberto Sánchez (Jefe de Operaciones) aprueba
const updatedRequest = {
  ...request,
  status: 'approved',
  approvedBy: 'Roberto Sánchez',  // user.name
  approvedAt: new Date().toISOString()
};

// Resultado:
// - Juan Pérez ve su solicitud aprobada
// - Roberto Sánchez ve la solicitud aprobada en su lista
// - RR.HH. ve la actualización en tiempo real
```

### Caso 3: Cambio de Departamento
```javascript
// Si un empleado cambia de departamento
// Solo necesita actualizar user.department

// Antes:
user.department = 'Operaciones';
// Ve solicitudes de Operaciones

// Después:
user.department = 'Ventas';
// Ahora ve solicitudes de Ventas
```

---

## 📈 Ventajas del Sistema

### ✅ Seguridad
- ✔️ Cada usuario ve solo lo que le corresponde
- ✔️ No hay acceso cruzado entre departamentos
- ✔️ RR.HH. tiene visibilidad completa para auditoría

### ✅ Escalabilidad
- ✔️ Fácil agregar nuevos departamentos
- ✔️ Fácil agregar nuevos empleados
- ✔️ Fácil agregar nuevos jefes

### ✅ Mantenibilidad
- ✔️ Lógica centralizada en `getFilteredRequests()`
- ✔️ Datos correlacionados por `department` y `employeeName`
- ✔️ Fácil de entender y modificar

### ✅ Experiencia de Usuario
- ✔️ Cada rol ve información relevante
- ✔️ Estadísticas específicas por contexto
- ✔️ Mensajes personalizados según rol y departamento

---

## 🧪 Escenarios de Prueba

### Test 1: Login como Empleado
```
1. Login: juan.perez@empresa.com / empleado123
2. Verificar: Solo ve 1 solicitud (la suya)
3. Verificar: Botón "Nueva Solicitud" visible
4. Verificar: No puede aprobar/rechazar
```

### Test 2: Login como Jefe de Operaciones
```
1. Login: jefe.operaciones@empresa.com / manager123
2. Verificar: Ve 3 solicitudes (solo de Operaciones)
3. Verificar: Puede aprobar/rechazar solicitudes pendientes
4. Verificar: Título dice "Departamento de Operaciones"
```

### Test 3: Login como RR.HH.
```
1. Login: rrhh@empresa.com / rrhh123
2. Verificar: Ve 9 solicitudes (todas)
3. Verificar: Ve todos los departamentos
4. Verificar: Columna de departamento visible
```

### Test 4: Crear Solicitud
```
1. Login como empleado
2. Crear nueva solicitud
3. Verificar: Solicitud tiene department correcto
4. Verificar: Jefe del departamento la ve
5. Verificar: RR.HH. la ve
6. Verificar: Otros departamentos NO la ven
```

---

## 🔮 Próximas Mejoras

### Fase 2: Workflow Multi-nivel
- [ ] Aprobación secuencial (Jefe → RR.HH. → Gerencia)
- [ ] Notificaciones automáticas
- [ ] Historial de cambios completo

### Fase 3: Reglas de Negocio
- [ ] Validar días disponibles por empleado
- [ ] Validar solapamiento de vacaciones en el equipo
- [ ] Reglas de antigüedad para tipos de vacaciones

### Fase 4: Reportes
- [ ] Reportes por departamento
- [ ] Exportar a Excel/PDF
- [ ] Dashboard analítico para RR.HH.

---

## 📝 Notas Técnicas

### Estructura de Datos de Solicitud
```javascript
{
  id: number,
  employeeName: string,      // Para filtrar por empleado
  employeeId: number,         // Referencia al ID del usuario
  department: string,         // Para filtrar por departamento
  position: string,           // Cargo del empleado
  startDate: string,          // Fecha ISO
  endDate: string,            // Fecha ISO
  days: number,               // Días calculados
  status: 'pending' | 'approved' | 'rejected' | 'cancelled',
  reason: string,             // Motivo de la solicitud
  vacationType: string,       // Tipo de vacación
  requestedBy: string,        // Rol que creó la solicitud
  createdAt: string,          // Timestamp ISO
  approvedBy?: string,        // Si fue aprobada
  approvedAt?: string,        // Timestamp de aprobación
  rejectedBy?: string,        // Si fue rechazada
  rejectedAt?: string,        // Timestamp de rechazo
  rejectionReason?: string,   // Motivo del rechazo
  history: Array              // Historial de acciones
}
```

### Estructura de Datos de Usuario
```javascript
{
  id: number,
  email: string,
  role: 'employee' | 'manager' | 'hr',
  name: string,
  department: string,         // CLAVE para correlación
  position: string            // Cargo/título
}
```

---

## ✅ Conclusión

El sistema de correlación está **100% funcional** y permite:

1. ✅ **Segmentación por rol**: Cada usuario ve solo lo que debe ver
2. ✅ **Segmentación por departamento**: Los jefes gestionan solo su equipo
3. ✅ **Visibilidad global**: RR.HH. tiene control total
4. ✅ **Escalabilidad**: Fácil agregar departamentos y usuarios
5. ✅ **Mantenibilidad**: Código limpio y bien estructurado

El sistema está listo para pruebas y puede ser expandido con facilidad. 🚀

