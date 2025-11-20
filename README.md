# Sistema de Inventario — Librería

Resumen breve: este repositorio contiene un sistema de inventario para una librería, con un backend en Node.js (API REST) y un frontend en React. Permite gestionar productos, categorías, proveedores, clientes, compras, ventas y generar reportes básicos.

## Integrantes
- Huacho Huamani Jeremy Mathias
- Perez Salcedo Stefano Sebastian
- Figueroa Ramos Italo
- Villoslada Salazar Vanessa
- Flores Huacharaqui Luis Angel

## Propósito
- Proveer una aplicación completa (servidor + cliente) para llevar control de stock, registrar transacciones y facilitar la gestión administrativa de una librería.

## Estructura del proyecto
- `backend/` — API Node.js, controladores, rutas, base de datos (SQLite) y scripts de inicialización.
- `frontend/` — aplicación React (JSX) que consume la API para mostrar y editar datos.

## Requisitos
- Node.js (v16+ recomendado)
- npm

## Pasos rápidos para ejecutar en desarrollo
1. Iniciar backend:

```powershell
cd backend
npm install
npm start
```

2. Iniciar frontend (en otra terminal):

```powershell
cd frontend
npm install
npm run dev
```

3. (Opcional) Si el frontend no apunta automáticamente al backend, configurar `VITE_API_BASE` con la URL del API (por ejemplo `http://localhost:3000/api`).

## Archivos README detallados
- `backend/README.md` — explicación y detalles del backend.
- `frontend/README.md` — explicación y detalles del frontend.

## Siguientes pasos recomendados
- Revisar y adaptar la configuración de la base de datos (`backend/config/database.js`).
- Añadir pruebas automáticas y documentación de la API (Swagger).
- Hacer copia de seguridad del archivo SQLite antes de cambios críticos.
