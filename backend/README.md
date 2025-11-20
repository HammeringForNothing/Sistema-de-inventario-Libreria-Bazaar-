# Backend — Sistema de Inventario (API)

Este directorio contiene el servidor API que expone las operaciones necesarias para gestionar el inventario de la librería. Está implementado en Node.js con rutas y controladores organizados por recursos.

## Para qué sirve
- Proveer una API REST para crear, leer, actualizar y eliminar entidades del sistema: productos, categorías, proveedores, clientes.
- Registrar y procesar transacciones comerciales: compras (entrada de stock) y ventas (salida de stock), manteniendo el inventario coherente.
- Generar reportes y estadísticas a partir de los datos almacenados.
- Exponer autenticación/autorización básica para proteger operaciones sensibles.

## Estructura relevante (resumen)
- `server.js` — punto de entrada del servidor (configura Express, middlewares y rutas).
- `package.json` — dependencias y scripts.
- `config/database.js` — configuración y conexión a la base de datos (SQLite en `database/`).
- `controllers/` — lógica de negocio por recurso: `productosController.js`, `ventasController.js`, `comprasController.js`, `proveedoresController.js`, `clientesController.js`, `categoriasController.js`, `reportesController.js`.
- `routes/` — definición de rutas y agrupación (por ejemplo `productos.js`, `ventas.js`, `compras.js`, `reportes.js`, `auth.js`).
- `middleware/auth.js` — middleware para proteger rutas mediante tokens o sesiones.
- `database/` — scripts de inicialización y archivos de la base de datos (ej. `init.js`, `cleanup_duplicates.js`, y archivos `.db` de SQLite).

## Características principales
- API REST organizada por recursos, con controladores separados.
- Persistencia en SQLite (archivo en `database/`), ideal para proyectos pequeños o pruebas.
- Middleware de autenticación para proteger endpoints sensibles.
- Scripts utilitarios para inicializar la BD y limpiar duplicados.
- Control básico de errores y respuestas JSON consistentes.

## Endpoints (ejemplos)
- Autenticación: `POST /api/auth/login` (login de usuario)
- Productos: `GET /api/productos`, `POST /api/productos`, `PUT /api/productos/:id`, `DELETE /api/productos/:id`
- Categorías: rutas en `/api/categorias`
- Proveedores / Clientes: rutas en `/api/proveedores`, `/api/clientes`
- Compras: `POST /api/compras` (aumenta stock)
- Ventas: `POST /api/ventas` (disminuye stock)
- Reportes: `GET /api/reportes/*` (generación de resúmenes)

> Nota: revisar `backend/routes/*.js` y `backend/controllers/*.js` para ver la implementación concreta y parámetros esperados.

## Cómo ejecutar (desarrollo)
1. Abrir terminal en `backend`.
2. Instalar dependencias:

```powershell
cd backend
npm install
```

3. Iniciar el servidor:

```powershell
npm start
```

El servidor debería arrancar (por defecto en el puerto definido en `server.js`, comúnmente 3000). Ver mensajes en consola.

## Seguridad y consideraciones
- Asegurar el secreto/token de autenticación en variables de entorno en producción.
- Validar y sanear entradas en controladores para prevenir inyección SQL o datos inválidos.
- Añadir límites de tasa (rate limiting) y protección contra CSRF si se expone públicamente.
- Respaldos periódicos de la base de datos SQLite o migración a un SGBD más robusto para entornos de producción.

## Mejores prácticas / mejoras futuras
- Migrar a PostgreSQL/MySQL para cargas mayores y concurrencia.
- Implementar tests automatizados (unitarios e integración para endpoints).
- Añadir documentación automática de API (Swagger/OpenAPI).
- Implementar roles de usuario (admin, vendedor) y permisos granulares.

---
Este archivo describe el backend y cómo empezar a usarlo. Revisa `config/database.js` y `server.js` para detalles de configuración.
