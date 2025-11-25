# 🧪 GUÍA RÁPIDA DE PRUEBA - MVP VACACIONES

## ⚡ PRUEBA RÁPIDA (5 minutos)

### **Escenario 1: Aprobación de Vacaciones** ✅

#### 1️⃣ **Como EMPLEADO - Crear Solicitud**
```
1. Abrir: http://localhost:3000
2. Login con:
   📧 juan.perez@empresa.com
   🔑 empleado123

3. Clic en "➕ Nueva Solicitud"
4. Llenar formulario:
   - Tipo: Vacaciones Anuales
   - Fecha Inicio: 2025-12-01
   - Fecha Fin: 2025-12-10
   - Motivo: Vacaciones de fin de año
5. Clic en "Enviar Solicitud"

✅ VERIFICAR: 
   - Modal de confirmación aparece
   - Solicitud aparece en la tabla con estado "⏳ Pendiente"
```

#### 2️⃣ **Como JEFE - Aprobar Solicitud**
```
6. Clic en "🚪 Cerrar Sesión"
7. Login con:
   📧 jefe.operaciones@empresa.com
   🔑 manager123

✅ VERIFICAR:
   - La solicitud de Juan Pérez aparece en la tabla
   - Status: "⏳ Pendiente"
   - Botones "✓" y "✗" visibles

8. Clic en botón "✓ Aprobar"
9. Revisar detalles en el modal
10. Clic en "✓ Confirmar"

✅ VERIFICAR:
   - Modal de éxito aparece
   - Status cambia a "✓ Aprobado"
   - Botón "📄" aparece (ver documento)
```

#### 3️⃣ **Como EMPLEADO - Ver Aprobación**
```
11. Clic en "🚪 Cerrar Sesión"
12. Login con:
    📧 juan.perez@empresa.com
    🔑 empleado123

✅ VERIFICAR:
   - Solicitud está en estado "✓ Aprobado" (verde)
   - Botón "📄" visible

13. Clic en botón "📄"

✅ VERIFICAR:
   - Documento de aprobación se abre
   - Muestra todos los datos correctamente
   - Botón "🖨️ Imprimir Documento" funciona
```

---

### **Escenario 2: Rechazo de Vacaciones** ❌

#### 1️⃣ **Como EMPLEADO - Crear Solicitud**
```
1. Login con:
   📧 pedro.garcia@empresa.com
   🔑 empleado123

2. Clic en "➕ Nueva Solicitud"
3. Llenar:
   - Tipo: Días Personales
   - Fecha Inicio: 2025-11-28
   - Fecha Fin: 2025-11-30
   - Motivo: Asuntos personales urgentes
4. Enviar

✅ VERIFICAR: Solicitud creada con estado "⏳ Pendiente"
```

#### 2️⃣ **Como JEFE - Rechazar Solicitud**
```
5. Cerrar sesión
6. Login con:
   📧 jefe.ventas@empresa.com
   🔑 manager123

✅ VERIFICAR:
   - Solicitud de Pedro García visible

7. Clic en botón "✗ Rechazar"
8. Escribir motivo:
   "Período de alta demanda. Por favor solicitar en diciembre."
9. Clic en "✗ Rechazar Solicitud"

✅ VERIFICAR:
   - Modal de confirmación aparece
   - Status cambia a "✗ Rechazado"
```

#### 3️⃣ **Como EMPLEADO - Ver Rechazo**
```
10. Cerrar sesión
11. Login con:
    📧 pedro.garcia@empresa.com
    🔑 empleado123

✅ VERIFICAR:
   - Solicitud en estado "✗ Rechazado" (rojo)
   - Botón "ℹ️" visible

12. Clic en botón "ℹ️"

✅ VERIFICAR:
   - Modal muestra motivo completo del rechazo
   - Muestra quién rechazó (Laura Ramírez)
   - Muestra fecha de rechazo
   - Sugerencia de crear nueva solicitud
```

---

### **Escenario 3: Vista RR.HH.** 👥

```
1. Login con:
   📧 rrhh@empresa.com
   🔑 rrhh123

✅ VERIFICAR:
   - Ve TODAS las solicitudes de TODOS los departamentos
   - Operaciones: Juan Pérez, Carlos López
   - Ventas: Ana Martínez, Pedro García
   - Tecnología: Lucía Torres, Miguel Silva
   
2. Puede aprobar/rechazar CUALQUIER solicitud pendiente
```

---

## 📋 CHECKLIST DE FUNCIONALIDADES

### **Crear Solicitud (Empleado)**
- [ ] Formulario se abre correctamente
- [ ] Calcula días automáticamente
- [ ] Validación de campos obligatorios
- [ ] Modal de confirmación aparece
- [ ] Solicitud aparece en tabla con estado "Pendiente"

### **Aprobar Solicitud (Jefe)**
- [ ] Solo ve solicitudes de su departamento
- [ ] Modal de confirmación muestra detalles completos
- [ ] Estado cambia a "Aprobado"
- [ ] Guarda quién aprobó y cuándo
- [ ] Empleado ve el cambio inmediatamente

### **Rechazar Solicitud (Jefe)**
- [ ] Campo de motivo es obligatorio
- [ ] Contador de caracteres funciona (max 500)
- [ ] Estado cambia a "Rechazado"
- [ ] Guarda motivo del rechazo
- [ ] Empleado puede ver el motivo completo

### **Ver Documento (Empleado)**
- [ ] Botón 📄 solo aparece en solicitudes aprobadas
- [ ] Documento se genera con datos correctos
- [ ] Muestra firma del jefe
- [ ] Puede imprimirse

### **Ver Motivo Rechazo (Empleado)**
- [ ] Botón ℹ️ solo aparece en solicitudes rechazadas
- [ ] Modal muestra motivo completo
- [ ] Muestra quién rechazó
- [ ] Muestra fecha de rechazo

### **Filtros por Rol**
- [ ] Empleado: Solo sus propias solicitudes
- [ ] Jefe: Solo solicitudes de su departamento
- [ ] RR.HH.: Todas las solicitudes

---

## 🎯 DEMOSTRACIÓN PARA PRESENTACIÓN

### **Guión Sugerido (3 minutos)**

**[0:00-0:30] Introducción**
```
"Este es un sistema de gestión de vacaciones con tres roles:
empleados, jefes de departamento y recursos humanos"
```

**[0:30-1:15] Empleado Crea Solicitud**
```
1. Login como empleado
2. Crear solicitud rápida
3. Mostrar confirmación
```

**[1:15-2:00] Jefe Aprueba**
```
1. Login como jefe
2. Mostrar filtro de departamento
3. Aprobar solicitud
4. Mostrar documento generado
```

**[2:00-2:30] Empleado Ve Resultado**
```
1. Volver como empleado
2. Ver estado aprobado
3. Abrir documento PDF
```

**[2:30-3:00] Bonus: Rechazo**
```
"También permite rechazar con motivo detallado
que el empleado puede ver y ajustar su solicitud"
```

---

## ⚠️ NOTAS IMPORTANTES

### **Datos Pre-cargados**
El sistema tiene solicitudes de ejemplo ya creadas para demostrar:
- ✅ Solicitudes aprobadas (con documento)
- ❌ Solicitudes rechazadas (con motivo)
- ⏳ Solicitudes pendientes
- ⊘ Solicitudes canceladas

### **Usuarios de Prueba**
Todos los usuarios usan la misma contraseña para facilitar la demo:
- Empleados: `empleado123`
- Jefes: `manager123`
- RR.HH.: `rrhh123`

### **Navegadores Recomendados**
- Chrome ✅
- Edge ✅
- Firefox ✅

---

## 🚀 COMANDO PARA INICIAR

```bash
npm start
```

La aplicación se abre automáticamente en: http://localhost:3000

---

## ✅ RESULTADO ESPERADO

Al completar las pruebas, deberías haber validado:

1. ✅ Empleado puede crear solicitudes
2. ✅ Jefe ve solicitudes de su departamento
3. ✅ Jefe puede aprobar con documento generado
4. ✅ Jefe puede rechazar con motivo obligatorio
5. ✅ Empleado ve la decisión inmediatamente
6. ✅ Empleado puede ver documento de aprobación
7. ✅ Empleado puede ver motivo de rechazo
8. ✅ RR.HH. ve todas las solicitudes
9. ✅ Filtros funcionan correctamente
10. ✅ Interfaz es clara e intuitiva

---

**¡Sistema listo para presentación! 🎉**

