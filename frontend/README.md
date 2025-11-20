# Frontend - Sistema de Inventario

Pequeña aplicación frontend en React (Vite) para consumir el backend del sistema de inventario.

Requisitos:
- Node.js 18+ y npm

Instalación y ejecución:

# Frontend — Sistema de Inventario (Interfaz)

Este directorio contiene la aplicación cliente construida con React (archivos .jsx). Su propósito es ofrecer una interfaz web para gestionar el inventario de la librería: productos, categorías, proveedores, clientes, compras, ventas y reportes.

## Para qué sirve
- Permitir a usuarios autenticados (personal de la librería) realizar operaciones CRUD sobre entidades (productos, categorías, proveedores, clientes).
- Registrar transacciones: compras (ingreso de stock) y ventas (salida de stock), con impacto en inventario y registros históricos.
- Generar y visualizar reportes y listados para control administrativo.

## Características principales
- Estructura basada en páginas y componentes:
	- `src/pages/` — vistas principales (Productos, Categorías, Proveedores, Clientes, Compras, Ventas, Dashboard, Login, Reportes).
	- `src/components/` — formularios y componentes reusables (ej. `ProductoForm.jsx`, `VentaForm.jsx`).
	- `src/api.js` — cliente API centralizado para comunicarse con el backend.
- Autenticación básica en UI (pantalla `Login.jsx`) y almacenamiento de token en memoria/almacenamiento local (depende de la implementación actual).
- Formularios de creación/edición con validaciones mínimas (campos requeridos, formatos básicos).
- Diseño simple en `src/styles.css` para una experiencia limpia y funcional.

## Tecnologías
- React (JSX)
- Vite (o bundler similar, según `package.json` en `frontend`)
- HTML/CSS para estilos simples

## Cómo ejecutar (desarrollo)
1. Abrir terminal en `frontend`.
2. Instalar dependencias:

```powershell
cd frontend
npm install
```

3. Iniciar servidor de desarrollo:

```powershell
npm run dev
```

4. Si el backend está en otro host/puerto, configurar la variable de entorno Vite `VITE_API_BASE` antes de iniciar (por ejemplo `http://localhost:3000/api`).

```powershell
setx VITE_API_BASE "http://localhost:3000/api"
```

## Consideraciones y mejoras sugeridas
- Manejo más robusto de autenticación (refresh tokens, expiración, roles).
- Validaciones de formularios más completas y feedback UX.
- Paginación, filtros y búsqueda en listados grandes.
- Manejo de errores de red y reconexión.
- Tests unitarios para componentes y pruebas E2E.

## Referencias en el proyecto
- Endpoints consumidos: rutas en `backend/routes/*.js` (por ejemplo `/api/productos`, `/api/ventas`, `/api/compras`, `/api/reportes`).
- Ajustes de API en `src/api.js`.

---
Archivo actualizado para describir el frontend. Para más cambios dime si quieres ejemplos de pantallas o mejorar el estilo.
