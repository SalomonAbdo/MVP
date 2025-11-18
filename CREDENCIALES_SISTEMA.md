# 🔐 Credenciales del Sistema de Gestión de Vacaciones

## ✅ Credenciales CORREGIDAS (Válidas)

### 👤 Recursos Humanos (RR.HH.)
```
Email:    rrhh@empresa.com
Password: rrhh123
Usuario:  María González
Rol:      hr (Recursos Humanos)
Depto:    Recursos Humanos
Acceso:   ✅ Ve TODAS las solicitudes (100%)
```

---

### 👔 Jefes de Departamento (Managers)

#### Jefe de Operaciones
```
Email:    jefe.operaciones@empresa.com
Password: manager123
Usuario:  Roberto Sánchez
Rol:      manager
Depto:    Operaciones
Acceso:   ✅ Ve solo solicitudes de Operaciones (33%)
```

#### Jefe de Ventas
```
Email:    jefe.ventas@empresa.com
Password: manager123
Usuario:  Laura Ramírez
Rol:      manager
Depto:    Ventas
Acceso:   ✅ Ve solo solicitudes de Ventas (33%)
```

#### Jefe de Tecnología (IT)
```
Email:    jefe.it@empresa.com
Password: manager123
Usuario:  Carlos Mendoza
Rol:      manager
Depto:    Tecnología
Acceso:   ✅ Ve solo solicitudes de Tecnología (33%)
```

---

### 👥 Empleados

#### Empleados de Operaciones
```
Email:    juan.perez@empresa.com
Password: empleado123
Usuario:  Juan Pérez
Rol:      employee
Depto:    Operaciones
Acceso:   ✅ Ve solo sus propias solicitudes

Email:    carlos.lopez@empresa.com
Password: empleado123
Usuario:  Carlos López
Rol:      employee
Depto:    Operaciones
Acceso:   ✅ Ve solo sus propias solicitudes
```

#### Empleados de Ventas
```
Email:    ana.martinez@empresa.com
Password: empleado123
Usuario:  Ana Martínez
Rol:      employee
Depto:    Ventas
Acceso:   ✅ Ve solo sus propias solicitudes

Email:    pedro.garcia@empresa.com
Password: empleado123
Usuario:  Pedro García
Rol:      employee
Depto:    Ventas
Acceso:   ✅ Ve solo sus propias solicitudes
```

#### Empleados de Tecnología
```
Email:    lucia.torres@empresa.com
Password: empleado123
Usuario:  Lucía Torres
Rol:      employee
Depto:    Tecnología
Acceso:   ✅ Ve solo sus propias solicitudes

Email:    miguel.silva@empresa.com
Password: empleado123
Usuario:  Miguel Silva
Rol:      employee
Depto:    Tecnología
Acceso:   ✅ Ve solo sus propias solicitudes
```

---

## ❌ Credenciales INCORRECTAS (NO Existen)

Estas credenciales estaban en la interfaz pero **NO funcionan**:

```
❌ admin@empresa.com / admin123         (NO EXISTE)
❌ empleado@empresa.com / empleado123   (NO EXISTE)
❌ manager@empresa.com / manager123     (NO EXISTE)
```

**NOTA**: Estas credenciales fueron **CORREGIDAS** en el archivo `Login.js`.

---

## 🧪 Credenciales Recomendadas para Pruebas

### Prueba Rápida (3 usuarios representativos)
1. **RR.HH.**: `rrhh@empresa.com` / `rrhh123` ← Ve todo
2. **Jefe**: `jefe.operaciones@empresa.com` / `manager123` ← Ve su depto
3. **Empleado**: `juan.perez@empresa.com` / `empleado123` ← Ve solo lo suyo

### Prueba Completa (Todos los roles)
- 1 RR.HH. (María González)
- 3 Jefes (Roberto, Laura, Carlos M.)
- 6 Empleados (Juan, Carlos L., Ana, Pedro, Lucía, Miguel)

---

## 📊 Resumen de Contraseñas

| Rol | Contraseña | Cantidad de Usuarios |
|-----|-----------|---------------------|
| **RR.HH.** | `rrhh123` | 1 |
| **Manager** | `manager123` | 3 |
| **Employee** | `empleado123` | 6 |

---

## 🔧 Solución Aplicada

### Cambios Realizados:

1. ✅ **Login.js** - Corregidas las credenciales de prueba en la interfaz
   - Antes: `admin@empresa.com`, `empleado@empresa.com`, `manager@empresa.com`
   - Ahora: `rrhh@empresa.com`, `jefe.operaciones@empresa.com`, `juan.perez@empresa.com`

2. ✅ **INICIAR_CON_GUIA.bat** - Ya tenía las credenciales correctas

3. ✅ **CREDENCIALES_SISTEMA.md** - Nuevo archivo con todas las credenciales

---

## ⚡ Inicio Rápido

### Opción 1: Usando el Script
```batch
INICIAR_CON_GUIA.bat
```
El script muestra todas las credenciales al iniciar.

### Opción 2: Manual
```batch
cd dbms
npm start
```
Luego usa las credenciales de este documento.

---

## 🎯 Verificación del Fix

Para verificar que funciona:

1. Inicia el sistema: `INICIAR_CON_GUIA.bat`
2. En la pantalla de login, haz click en:
   - **"RR.HH.: rrhh@empresa.com / rrhh123"** ← Debe rellenar automáticamente
3. Presiona "Iniciar Sesión"
4. ✅ Debe entrar como **María González** (RR.HH.)

---

## 📞 Soporte

Si encuentras problemas:
- Verifica que estés usando las credenciales de la sección "✅ Credenciales CORREGIDAS"
- NO uses las credenciales de la sección "❌ Credenciales INCORRECTAS"
- Consulta `GUIA_PRUEBAS_CORRELACION.md` para casos de prueba completos

---

*Documento generado: 18/11/2025*  
*Última actualización: Fix de credenciales en Login.js*

