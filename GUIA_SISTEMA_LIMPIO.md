# 🧪 GUÍA DE PRUEBA - SISTEMA LIMPIO

## ✅ SISTEMA PREPARADO PARA PRUEBAS DESDE CERO

**Fecha:** 25 de Noviembre, 2025
**Estado:** Todas las solicitudes eliminadas
**Listo para:** Demostración limpia del flujo completo

---

## 🎯 OBJETIVO

Probar el flujo completo de solicitudes de vacaciones desde cero, sin datos precargados:

1. ✅ Empleado crea solicitud
2. ✅ Jefe la ve en su departamento
3. ✅ Jefe aprueba o rechaza
4. ✅ Empleado ve la respuesta

---

## 🚀 INICIAR EL SISTEMA

```bash
npm start
```

La aplicación se abrirá en: **http://localhost:3000**

---

## 📋 PRUEBA 1: FLUJO DE APROBACIÓN COMPLETO

### **Paso 1: Empleado Crea Solicitud** 👤

```
1. Abrir: http://localhost:3000
2. Login:
   📧 Email: juan.perez@empresa.com
   🔑 Password: empleado123

3. Verificar Dashboard:
   ✅ Debe estar VACÍO (sin solicitudes)
   ✅ Estadísticas en 0

4. Clic en "➕ Nueva Solicitud"

5. Llenar formulario:
   ┌─────────────────────────────────────┐
   │ Tipo de vacación:                   │
   │ > Vacaciones Anuales                │
   │                                     │
   │ Fecha de inicio:                    │
   │ > 2025-12-15                        │
   │                                     │
   │ Fecha de fin:                       │
   │ > 2025-12-20                        │
   │                                     │
   │ Días: 6 (calculado automáticamente) │
   │                                     │
   │ Motivo:                             │
   │ > Vacaciones de fin de año          │
   └─────────────────────────────────────┘

6. Clic en "Enviar Solicitud"

7. VERIFICAR:
   ✅ Modal de confirmación aparece
   ✅ Mensaje: "Solicitud Creada Exitosamente"
   ✅ Cerrar modal

8. VERIFICAR en la tabla:
   ✅ Aparece 1 solicitud
   ✅ Estado: "⏳ Pendiente" (amarillo)
   ✅ Botones: [✎ Editar] [⊘ Cancelar]

9. VERIFICAR estadísticas:
   ✅ Total: 1
   ✅ Pendientes: 1
   ✅ Aprobadas: 0
   ✅ Rechazadas: 0
```

### **Paso 2: Jefe Ve la Solicitud** 👨‍💼

```
10. Clic en "🚪 Cerrar Sesión"

11. Login como Jefe:
    📧 Email: jefe.operaciones@empresa.com
    🔑 Password: manager123

12. VERIFICAR Dashboard del Jefe:
    ✅ Aparece la solicitud de Juan Pérez
    ✅ Muestra: "Solicitudes del Departamento de Operaciones"
    
13. VERIFICAR en la tabla:
    ┌──────────────────────────────────────────────┐
    │ 👤 Juan Pérez                                │
    │ 🏢 Operaciones                               │
    │ 📋 Vacaciones Anuales                        │
    │ 📅 15/12/2025 - 20/12/2025                  │
    │ ⏰ 6 días                                    │
    │ 📝 Vacaciones de fin de año                  │
    │ ⏳ Pendiente                                 │
    │ [✓ Aprobar] [✗ Rechazar]                    │
    └──────────────────────────────────────────────┘
```

### **Paso 3: Jefe Aprueba la Solicitud** ✅

```
14. Clic en botón "✓ Aprobar"

15. VERIFICAR Modal de Confirmación:
    ┌─────────────────────────────────────┐
    │ ¿Aprobar solicitud de vacaciones?   │
    │                                     │
    │ 👤 Empleado: Juan Pérez             │
    │ 🏢 Departamento: Operaciones        │
    │ 📋 Tipo: Vacaciones Anuales         │
    │ 📅 Período: 15/12 - 20/12/2025     │
    │ ⏰ Total: 6 días                    │
    │ 📝 Motivo: Vacaciones de fin de año │
    │                                     │
    │ [✕ Cancelar] [✓ Confirmar]         │
    └─────────────────────────────────────┘

16. Clic en "✓ Confirmar"

17. VERIFICAR Modal de Éxito:
    ✅ Título: "Solicitud Aprobada Exitosamente"
    ✅ Mensaje: "El empleado ha sido notificado..."
    ✅ Cerrar modal

18. VERIFICAR en la tabla:
    ✅ Estado cambió a: "✓ Aprobado" (verde)
    ✅ Botón visible: [📄 Ver Documento]
    ✅ Botones de aprobar/rechazar desaparecieron
```

### **Paso 4: Empleado Ve la Aprobación** 📄

```
19. Clic en "🚪 Cerrar Sesión"

20. Login como Empleado:
    📧 Email: juan.perez@empresa.com
    🔑 Password: empleado123

21. VERIFICAR Dashboard:
    ✅ Estadísticas:
       - Total: 1
       - Pendientes: 0
       - Aprobadas: 1
       - Rechazadas: 0

22. VERIFICAR en la tabla:
    ✅ Estado: "✓ Aprobado" (verde)
    ✅ Botón visible: [📄 Ver Documento]

23. Clic en "📄 Ver Documento"

24. VERIFICAR Documento de Aprobación:
    ✅ Título: "DOCUMENTO DE APROBACIÓN DE VACACIONES"
    ✅ Logo de la empresa
    ✅ Datos del empleado:
       - Nombre: Juan Pérez
       - Departamento: Operaciones
       - ID: 5
    ✅ Período aprobado: 15/12/2025 - 20/12/2025
    ✅ Días aprobados: 6
    ✅ Tipo: Vacaciones Anuales
    ✅ Aprobado por: Roberto Sánchez
    ✅ Fecha de aprobación visible
    ✅ Botón: [🖨️ Imprimir Documento]

25. (Opcional) Clic en "🖨️ Imprimir Documento"
    ✅ Se abre ventana de impresión del navegador
```

---

## 📋 PRUEBA 2: FLUJO DE RECHAZO COMPLETO

### **Paso 1: Empleado Crea Segunda Solicitud** 👤

```
1. (Continuar con sesión de juan.perez@empresa.com)
   O Login si cerraste sesión

2. Clic en "➕ Nueva Solicitud"

3. Llenar formulario:
   ┌─────────────────────────────────────┐
   │ Tipo de vacación:                   │
   │ > Días Personales                   │
   │                                     │
   │ Fecha de inicio:                    │
   │ > 2025-11-28                        │
   │                                     │
   │ Fecha de fin:                       │
   │ > 2025-11-29                        │
   │                                     │
   │ Días: 2 (calculado automáticamente) │
   │                                     │
   │ Motivo:                             │
   │ > Asuntos personales urgentes       │
   └─────────────────────────────────────┘

4. Clic en "Enviar Solicitud"

5. VERIFICAR:
   ✅ Modal de confirmación
   ✅ Ahora tiene 2 solicitudes en total:
      - 1 Aprobada (dic 15-20)
      - 1 Pendiente (nov 28-29)
```

### **Paso 2: Jefe Rechaza la Solicitud** ❌

```
6. Cerrar sesión

7. Login como Jefe:
   📧 Email: jefe.operaciones@empresa.com
   🔑 Password: manager123

8. VERIFICAR:
   ✅ Ve 2 solicitudes de Juan Pérez
   ✅ Una aprobada y una pendiente

9. En la solicitud PENDIENTE (nov 28-29):
   Clic en botón "✗ Rechazar"

10. VERIFICAR Modal de Rechazo:
    ┌─────────────────────────────────────┐
    │ Rechazar Solicitud de Vacaciones    │
    │                                     │
    │ 👤 Empleado: Juan Pérez             │
    │ 📅 Período: 28/11 - 29/11/2025     │
    │ ⏰ Días: 2 días                     │
    │                                     │
    │ 📝 Motivo del Rechazo *             │
    │ ┌─────────────────────────────┐   │
    │ │ [Campo de texto vacío]       │   │
    │ │                              │   │
    │ └─────────────────────────────┘   │
    │ 0/500 caracteres                    │
    │                                     │
    │ ⚠️ El empleado recibirá esta        │
    │    información...                   │
    │                                     │
    │ [✕ Cancelar] [✗ Rechazar]          │
    │           (deshabilitado)           │
    └─────────────────────────────────────┘

11. Escribir motivo:
    "La fecha solicitada coincide con un período de alta 
    demanda operacional. Por favor, solicitar en diciembre 
    después del día 10."

12. VERIFICAR:
    ✅ Contador: 138/500 caracteres
    ✅ Botón "Rechazar" ahora está habilitado

13. Clic en "✗ Rechazar Solicitud"

14. VERIFICAR Modal de Confirmación:
    ✅ Título: "Solicitud Rechazada"
    ✅ Muestra el motivo completo
    ✅ Mensaje de notificación al empleado

15. VERIFICAR en la tabla:
    ✅ Estado cambió a: "✗ Rechazado" (rojo)
    ✅ Botón visible: [ℹ️ Ver Detalles]
```

### **Paso 3: Empleado Ve el Rechazo** 📋

```
16. Cerrar sesión

17. Login como Empleado:
    📧 Email: juan.perez@empresa.com
    🔑 Password: empleado123

18. VERIFICAR Dashboard:
    ✅ Estadísticas:
       - Total: 2
       - Pendientes: 0
       - Aprobadas: 1
       - Rechazadas: 1

19. VERIFICAR tabla:
    ✅ Primera solicitud: "✓ Aprobado" con [📄]
    ✅ Segunda solicitud: "✗ Rechazado" con [ℹ️]

20. En la solicitud RECHAZADA:
    Clic en "ℹ️ Ver Motivo"

21. VERIFICAR Modal de Detalles:
    ┌─────────────────────────────────────┐
    │ Detalles de Solicitud Rechazada     │
    │                                     │
    │ 👤 Información del Empleado         │
    │ Empleado: Juan Pérez                │
    │ Departamento: Operaciones           │
    │ Tipo: Días Personales               │
    │                                     │
    │ 📅 Período Solicitado               │
    │ Inicio: 28/11/2025                  │
    │ Fin: 29/11/2025                     │
    │ Total: 2 días                       │
    │                                     │
    │ 📝 Motivo Original:                 │
    │ "Asuntos personales urgentes"       │
    │                                     │
    │ ❌ Motivo del Rechazo:              │
    │ "La fecha solicitada coincide con   │
    │  un período de alta demanda..."     │
    │                                     │
    │ 👨‍💼 Rechazada por: Roberto Sánchez  │
    │ 🕐 Fecha de rechazo: [fecha/hora]  │
    │                                     │
    │ 💡 Sugerencia: Puede crear una      │
    │    nueva solicitud considerando     │
    │    las observaciones...             │
    │                                     │
    │ [Cerrar]                            │
    └─────────────────────────────────────┘

22. VERIFICAR:
    ✅ Se ve el motivo COMPLETO del jefe
    ✅ Se ve quién rechazó
    ✅ Se ve cuándo rechazó
    ✅ Sugerencia para crear nueva solicitud
```

---

## 📋 PRUEBA 3: DIFERENTES DEPARTAMENTOS

### **Probar Filtro de Departamentos**

```
1. Login como Empleado de VENTAS:
   📧 Email: pedro.garcia@empresa.com
   🔑 Password: empleado123

2. Crear solicitud:
   - Tipo: Vacaciones Anuales
   - Inicio: 2025-12-20
   - Fin: 2025-12-31
   - Motivo: Vacaciones de fin de año

3. VERIFICAR:
   ✅ Solicitud creada correctamente
   ✅ Estado: Pendiente

4. Logout y Login como Jefe de OPERACIONES:
   📧 Email: jefe.operaciones@empresa.com
   🔑 Password: manager123

5. VERIFICAR:
   ✅ NO ve la solicitud de Pedro García (es de Ventas)
   ✅ Solo ve las 2 solicitudes de Juan Pérez (Operaciones)

6. Logout y Login como Jefe de VENTAS:
   📧 Email: jefe.ventas@empresa.com
   🔑 Password: manager123

7. VERIFICAR:
   ✅ SÍ ve la solicitud de Pedro García
   ✅ NO ve las solicitudes de Juan Pérez (es de Operaciones)

8. Aprobar la solicitud de Pedro García

9. Login como RR.HH.:
   📧 Email: rrhh@empresa.com
   🔑 Password: rrhh123

10. VERIFICAR:
    ✅ Ve TODAS las solicitudes:
       - 2 de Juan Pérez (Operaciones)
       - 1 de Pedro García (Ventas)
    ✅ Total: 3 solicitudes
    ✅ De todos los departamentos
```

---

## 📋 PRUEBA 4: EDITAR Y CANCELAR

### **Editar Solicitud Pendiente**

```
1. Login como Empleado de TECNOLOGÍA:
   📧 Email: lucia.torres@empresa.com
   🔑 Password: empleado123

2. Crear solicitud:
   - Tipo: Vacaciones Anuales
   - Inicio: 2025-12-23
   - Fin: 2025-12-30
   - Motivo: Vacaciones de Navidad

3. VERIFICAR:
   ✅ Solicitud creada
   ✅ Botones visibles: [✎ Editar] [⊘ Cancelar]

4. Clic en "✎ Editar"

5. Modificar en el formulario:
   - Fecha Fin: Cambiar a 2026-01-02
   - Días: Ahora muestra 11 días

6. Clic en "Actualizar Solicitud"

7. VERIFICAR:
   ✅ Solicitud actualizada
   ✅ Nueva fecha fin: 02/01/2026
   ✅ Nuevos días: 11

8. Clic en "⊘ Cancelar"

9. VERIFICAR Modal de Confirmación:
   ✅ Pregunta si está seguro
   ✅ Muestra detalles de la solicitud

10. Clic en "✓ Confirmar"

11. VERIFICAR:
    ✅ Estado cambió a: "⊘ Cancelado" (gris)
    ✅ Sin botones de acción
    ✅ Texto: "Cancelada por el empleado"
```

---

## ✅ CHECKLIST DE VALIDACIÓN

### **Funcionalidad Básica**
- [ ] Empleado puede crear solicitudes
- [ ] Modal de confirmación aparece al crear
- [ ] Solicitud aparece en estado "Pendiente"
- [ ] Estadísticas se actualizan correctamente

### **Gestión por Jefe**
- [ ] Jefe solo ve su departamento
- [ ] Puede aprobar solicitudes
- [ ] Modal de confirmación al aprobar
- [ ] Puede rechazar solicitudes
- [ ] Campo de motivo es obligatorio al rechazar
- [ ] Contador de caracteres funciona (0/500)

### **Visualización de Respuestas**
- [ ] Empleado ve solicitudes aprobadas con botón 📄
- [ ] Documento de aprobación se genera correctamente
- [ ] Documento es imprimible
- [ ] Empleado ve solicitudes rechazadas con botón ℹ️
- [ ] Modal de rechazo muestra motivo completo
- [ ] Muestra quién y cuándo rechazó

### **Filtros y Permisos**
- [ ] Empleado solo ve sus propias solicitudes
- [ ] Jefe solo ve solicitudes de su departamento
- [ ] RR.HH. ve todas las solicitudes
- [ ] Filtros funcionan correctamente

### **Edición y Cancelación**
- [ ] Empleado puede editar solicitudes pendientes
- [ ] Empleado puede cancelar solicitudes pendientes
- [ ] Modal de confirmación al cancelar
- [ ] Estado cambia a "Cancelado" correctamente

---

## 🎯 ESCENARIO DE DEMOSTRACIÓN (3 MINUTOS)

### **Para tu Presentación:**

```
[0:00-0:45] CREAR SOLICITUD
Login: juan.perez@empresa.com / empleado123
- Dashboard vacío
- Nueva solicitud: 15-20 diciembre
- Confirmar creación

[0:45-1:30] APROBAR
Login: jefe.operaciones@empresa.com / manager123
- Ver solicitud de Juan
- Aprobar con confirmación
- Mostrar éxito

[1:30-2:15] VER DOCUMENTO
Login: juan.perez@empresa.com / empleado123
- Ver estado aprobado
- Abrir documento
- Mostrar formato imprimible

[2:15-3:00] BONUS: RECHAZO
- Crear otra solicitud
- Login como jefe
- Rechazar con motivo
- Mostrar que empleado ve el motivo
```

---

## 📊 RESULTADO ESPERADO

Al completar estas pruebas, deberías haber validado:

✅ Creación de solicitudes desde cero
✅ Flujo completo de aprobación
✅ Flujo completo de rechazo
✅ Generación de documentos
✅ Visualización de motivos de rechazo
✅ Filtros por departamento
✅ Edición y cancelación
✅ Sistema 100% funcional

---

## 🎉 SISTEMA LISTO

Tu sistema de gestión de vacaciones está **completamente limpio** y listo para una demostración desde cero. Puedes crear todas las solicitudes que necesites para probar el flujo completo.

**¡Buena suerte en tu presentación! 🚀**

