# 🧪 Guía Rápida de Pruebas - Sistema de Correlación

## 🚀 Inicio Rápido

Para probar el sistema de correlación, sigue estos pasos:

1. Inicia el proyecto: `npm start`
2. Abre el navegador en `http://localhost:3000`
3. Usa las credenciales de prueba para diferentes roles

---

## 👥 Credenciales de Prueba

### 📋 Formato: `email / password`

#### 👔 Recursos Humanos (Ve TODO)
```
rrhh@empresa.com / rrhh123
```
**Espera ver**: 9 solicitudes de todos los departamentos

---

#### 👔 Jefes de Departamento (Ve solo su departamento)

**Jefe de Operaciones**
```
jefe.operaciones@empresa.com / manager123
```
**Espera ver**: 3 solicitudes (Juan Pérez y Carlos López)

**Jefe de Ventas**
```
jefe.ventas@empresa.com / manager123
```
**Espera ver**: 3 solicitudes (Ana Martínez y Pedro García)

**Jefe de IT**
```
jefe.it@empresa.com / manager123
```
**Espera ver**: 3 solicitudes (Lucía Torres y Miguel Silva)

---

#### 👨‍💻 Empleados (Ve solo sus solicitudes)

**Operaciones**
```
juan.perez@empresa.com / empleado123
```
**Espera ver**: 1 solicitud propia

```
carlos.lopez@empresa.com / empleado123
```
**Espera ver**: 2 solicitudes propias

**Ventas**
```
ana.martinez@empresa.com / empleado123
```
**Espera ver**: 2 solicitudes propias

```
pedro.garcia@empresa.com / empleado123
```
**Espera ver**: 1 solicitud propia

**Tecnología**
```
lucia.torres@empresa.com / empleado123
```
**Espera ver**: 2 solicitudes propias

```
miguel.silva@empresa.com / empleado123
```
**Espera ver**: 1 solicitud propia

---

## ✅ Checklist de Pruebas

### 🧪 Test 1: Verificar Correlación por Rol

- [ ] Login como RR.HH. → Ve 9 solicitudes
- [ ] Login como Jefe de Operaciones → Ve 3 solicitudes de Operaciones
- [ ] Login como Jefe de Ventas → Ve 3 solicitudes de Ventas
- [ ] Login como Jefe de IT → Ve 3 solicitudes de Tecnología
- [ ] Login como Empleado → Ve solo sus propias solicitudes

### 🧪 Test 2: Verificar Permisos

- [ ] Empleado puede crear solicitud ✓
- [ ] Empleado NO puede aprobar/rechazar ✗
- [ ] Jefe puede aprobar/rechazar solicitudes de su departamento ✓
- [ ] Jefe NO ve solicitudes de otros departamentos ✗
- [ ] RR.HH. ve todas las solicitudes ✓

### 🧪 Test 3: Verificar Estadísticas

- [ ] Estadísticas muestran solo solicitudes filtradas
- [ ] Total de solicitudes es correcto para cada rol
- [ ] Pendientes, Aprobadas, Rechazadas son correctas

### 🧪 Test 4: Verificar Mensajes Personalizados

- [ ] Mensaje de bienvenida muestra departamento
- [ ] Título de sección muestra departamento (para jefes)
- [ ] Mensaje de "sin solicitudes" es apropiado para cada rol

### 🧪 Test 5: Crear Nueva Solicitud

- [ ] Login como empleado
- [ ] Crear nueva solicitud
- [ ] Verificar que aparece en su lista
- [ ] Login como su jefe → Debe ver la nueva solicitud
- [ ] Login como RR.HH. → Debe ver la nueva solicitud
- [ ] Login como jefe de otro departamento → NO debe verla

### 🧪 Test 6: Aprobar/Rechazar Solicitud

**Como Jefe de Operaciones**:
- [ ] Ver solicitud pendiente de Juan Pérez
- [ ] Aprobar la solicitud
- [ ] Verificar modal de confirmación
- [ ] Verificar que cambia a "Aprobada"

**Como Juan Pérez**:
- [ ] Logout y login como juan.perez@empresa.com
- [ ] Ver que su solicitud ahora está aprobada
- [ ] Ver botón de documento de aprobación

### 🧪 Test 7: Rechazar con Motivo

**Como Jefe de Ventas**:
- [ ] Ver solicitud pendiente de Pedro García
- [ ] Hacer clic en rechazar
- [ ] Ingresar motivo en el modal
- [ ] Confirmar rechazo
- [ ] Verificar modal de confirmación

**Como Pedro García**:
- [ ] Logout y login como pedro.garcia@empresa.com
- [ ] Ver que su solicitud está rechazada
- [ ] Hacer clic en ver detalles (ℹ️)
- [ ] Verificar que se muestra el motivo del rechazo

### 🧪 Test 8: Cancelar Solicitud

**Como Empleado**:
- [ ] Ver solicitud pendiente propia
- [ ] Hacer clic en cancelar (⊘)
- [ ] Confirmar en el modal
- [ ] Verificar que cambia a "Cancelada"

---

## 📊 Matriz de Visibilidad Esperada

| Usuario | Operaciones | Ventas | Tecnología | Total |
|---------|-------------|--------|------------|-------|
| **RR.HH.** | ✅ 3 | ✅ 3 | ✅ 3 | 9 |
| **Jefe Operaciones** | ✅ 3 | ❌ 0 | ❌ 0 | 3 |
| **Jefe Ventas** | ❌ 0 | ✅ 3 | ❌ 0 | 3 |
| **Jefe IT** | ❌ 0 | ❌ 0 | ✅ 3 | 3 |
| **Juan Pérez** | ✅ 1 | ❌ 0 | ❌ 0 | 1 |
| **Carlos López** | ✅ 2 | ❌ 0 | ❌ 0 | 2 |
| **Ana Martínez** | ❌ 0 | ✅ 2 | ❌ 0 | 2 |
| **Pedro García** | ❌ 0 | ✅ 1 | ❌ 0 | 1 |
| **Lucía Torres** | ❌ 0 | ❌ 0 | ✅ 2 | 2 |
| **Miguel Silva** | ❌ 0 | ❌ 0 | ✅ 1 | 1 |

---

## 🎯 Escenarios Críticos

### Escenario 1: Separación de Departamentos
```
1. Login como jefe.operaciones@empresa.com
2. Verificar: Solo ve empleados de Operaciones
3. Verificar: NO ve empleados de Ventas o IT
4. Logout
5. Login como jefe.ventas@empresa.com
6. Verificar: Solo ve empleados de Ventas
7. Verificar: NO ve empleados de Operaciones o IT
```

### Escenario 2: Creación y Visibilidad
```
1. Login como juan.perez@empresa.com (Operaciones)
2. Crear nueva solicitud
3. Logout
4. Login como jefe.operaciones@empresa.com
5. Verificar: Nueva solicitud visible
6. Logout
7. Login como jefe.ventas@empresa.com
8. Verificar: Nueva solicitud NO visible
```

### Escenario 3: Flujo Completo de Aprobación
```
1. Login como pedro.garcia@empresa.com (Ventas)
2. Crear solicitud de 5 días
3. Logout
4. Login como jefe.ventas@empresa.com
5. Ver solicitud pendiente
6. Aprobar solicitud
7. Logout
8. Login como pedro.garcia@empresa.com
9. Ver solicitud aprobada
10. Descargar documento de aprobación
11. Logout
12. Login como rrhh@empresa.com
13. Verificar: Solicitud aprobada visible en la lista
```

---

## 🐛 Problemas Comunes y Soluciones

### Problema: "No veo solicitudes"
**Solución**: Verifica que estés usando las credenciales correctas y que el empleado tenga solicitudes creadas.

### Problema: "Veo solicitudes de otros departamentos"
**Solución**: Verifica que el filtro en `getFilteredRequests()` esté aplicándose correctamente.

### Problema: "No puedo aprobar solicitudes"
**Solución**: Solo jefes y RR.HH. pueden aprobar. Los empleados no tienen ese permiso.

### Problema: "Las estadísticas son incorrectas"
**Solución**: Las estadísticas se calculan sobre `filteredRequests`, no sobre todas las solicitudes.

---

## 📸 Capturas de Pantalla Esperadas

### RR.HH. (9 solicitudes)
```
┌─────────────────────────────────────────┐
│ Total Solicitudes: 9                    │
│ Pendientes: 4                           │
│ Aprobadas: 3                            │
│ Rechazadas: 1                           │
└─────────────────────────────────────────┘
```

### Jefe de Operaciones (3 solicitudes)
```
┌─────────────────────────────────────────┐
│ Total Solicitudes: 3                    │
│ Pendientes: 1                           │
│ Aprobadas: 1                            │
│ Rechazadas: 1                           │
└─────────────────────────────────────────┘
```

### Juan Pérez - Empleado (1 solicitud)
```
┌─────────────────────────────────────────┐
│ Mis Solicitudes: 1                      │
│ Pendientes: 1                           │
│ Aprobadas: 0                            │
│ Rechazadas: 0                           │
└─────────────────────────────────────────┘
```

---

## ✅ Checklist Final

- [ ] Todas las credenciales funcionan
- [ ] Cada rol ve solo lo que debe ver
- [ ] Estadísticas correctas por rol
- [ ] Mensajes personalizados por departamento
- [ ] Botones de acción apropiados por rol
- [ ] Modales funcionan correctamente
- [ ] Creación de solicitudes asigna departamento correcto
- [ ] Aprobación/Rechazo funciona
- [ ] Cancelación funciona
- [ ] Sin errores en consola

---

## 🎓 Conclusión

Si todos los tests pasan, el sistema de correlación está funcionando correctamente. Cada usuario ve exactamente lo que debe ver según su rol y departamento, sin acceso cruzado no autorizado.

**¡Sistema Listo para Producción!** 🚀

