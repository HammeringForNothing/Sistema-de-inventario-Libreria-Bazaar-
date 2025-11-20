const express = require('express');
const cors = require('cors');
const path = require('path');
const bodyParser = require('body-parser');

// Importar rutas
const productosRoutes = require('./routes/productos');
const categoriasRoutes = require('./routes/categorias');
const proveedoresRoutes = require('./routes/proveedores');
const clientesRoutes = require('./routes/clientes');
const ventasRoutes = require('./routes/ventas');
const comprasRoutes = require('./routes/compras');
const reportesRoutes = require('./routes/reportes');

// Inicializar base de datos
const { inicializarBaseDeDatos } = require('./database/init');
inicializarBaseDeDatos();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Auth middleware (verify JWT for non-GET requests)
const { authMiddleware } = require('./middleware/auth')
app.use('/api', authMiddleware)

// Auth routes (login)
const authRoutes = require('./routes/auth')
app.use('/api', authRoutes)

// Rutas
app.use('/api/productos', productosRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/compras', comprasRoutes);
app.use('/api/reportes', reportesRoutes);

// Ruta de bienvenida con documentación completa
app.get('/', (req, res) => {
    const documentacion = {
        mensaje: 'Bienvenido al Sistema de Inventario - Librería Bazar Ali',
        version: '1.0.0',
        descripcion: 'API REST para la gestión de inventario de la librería-bazar Ali',
        endpoints: {
            // Productos
            productos: {
                'GET /api/productos': 'Obtener todos los productos',
                'GET /api/productos/:id': 'Obtener un producto por ID',
                'POST /api/productos': 'Crear nuevo producto',
                'PUT /api/productos/:id': 'Actualizar producto',
                'DELETE /api/productos/:id': 'Eliminar producto (soft delete)'
            },
            // Categorías
            categorias: {
                'GET /api/categorias': 'Obtener todas las categorías',
                'POST /api/categorias': 'Crear nueva categoría'
            },
            // Proveedores
            proveedores: {
                'GET /api/proveedores': 'Obtener todos los proveedores',
                'POST /api/proveedores': 'Crear nuevo proveedor'
            },
            // Clientes
            clientes: {
                'GET /api/clientes': 'Obtener todos los clientes',
                'POST /api/clientes': 'Crear nuevo cliente'
            },
            // Ventas
            ventas: {
                'GET /api/ventas': 'Obtener todas las ventas',
                'POST /api/ventas': 'Crear nueva venta'
            },
            // Compras
            compras: {
                'GET /api/compras': 'Obtener todas las compras',
                'POST /api/compras': 'Crear nueva compra'
            },
            // Reportes
            reportes: {
                'GET /api/reportes/estadisticas': 'Obtener estadísticas del dashboard',
                'GET /api/reportes/stock-bajo': 'Obtener productos con stock bajo',
                'GET /api/reportes/productos-caducados': 'Obtener productos próximos a caducar'
            }
        },
        ejemplos: {
            crearProducto: {
                metodo: 'POST',
                url: '/api/productos',
                body: {
                    nombre: 'Nombre del producto',
                    descripcion: 'Descripción opcional',
                    precio_venta: 10.50,
                    precio_compra: 5.25,
                    stock: 100,
                    stock_minimo: 10,
                    categoria_id: 1,
                    proveedor_id: 1,
                    fecha_caducidad: '2024-12-31',
                    codigo_barras: '750100000999'
                }
            },
            crearVenta: {
                metodo: 'POST',
                url: '/api/ventas',
                body: {
                    cliente_id: 1,
                    detalles: [
                        {
                            producto_id: 1,
                            cantidad: 2,
                            precio_unitario: 1.50
                        },
                        {
                            producto_id: 2,
                            cantidad: 1,
                            precio_unitario: 8.00
                        }
                    ]
                }
            }
        },
        status: 'Servidor funcionando correctamente',
        baseUrl: `http://localhost:${PORT}`
    };
    
    res.json(documentacion);
});

// Ruta de salud para verificar que el servidor está vivo
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage()
    });
});

// Ruta para ver información del sistema
app.get('/info', (req, res) => {
    const systemInfo = {
        nodeVersion: process.version,
        platform: process.platform,
        arch: process.arch,
        memory: process.memoryUsage(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
    };
    res.json(systemInfo);
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Endpoint no encontrado',
        mensaje: `La ruta ${req.method} ${req.path} no existe`,
        endpointsDisponibles: {
            documentacion: 'GET /',
            salud: 'GET /health',
            info: 'GET /info',
            productos: 'GET /api/productos',
            categorias: 'GET /api/categorias',
            proveedores: 'GET /api/proveedores',
            clientes: 'GET /api/clientes',
            ventas: 'GET /api/ventas',
            compras: 'GET /api/compras',
            reportes: 'GET /api/reportes/estadisticas'
        }
    });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
    console.error('Error no manejado:', err);
    res.status(500).json({ 
        error: 'Error interno del servidor',
        mensaje: 'Ocurrió un error inesperado en el servidor',
        timestamp: new Date().toISOString()
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`=================================`);
    console.log(`Sistema de Inventario - Librería Bazar Ali`);
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`=================================`);
    console.log(`Endpoints disponibles:`);
    console.log(`  📄 Documentación: http://localhost:${PORT}/`);
    console.log(`  ❤️  Salud: http://localhost:${PORT}/health`);
    console.log(`  ℹ️  Info: http://localhost:${PORT}/info`);
    console.log(`  📦 Productos: http://localhost:${PORT}/api/productos`);
    console.log(`  🏷️  Categorías: http://localhost:${PORT}/api/categorias`);
    console.log(`  🏢 Proveedores: http://localhost:${PORT}/api/proveedores`);
    console.log(`  👥 Clientes: http://localhost:${PORT}/api/clientes`);
    console.log(`  💰 Ventas: http://localhost:${PORT}/api/ventas`);
    console.log(`  🛒 Compras: http://localhost:${PORT}/api/compras`);
    console.log(`  📊 Reportes: http://localhost:${PORT}/api/reportes/estadisticas`);
    console.log(`=================================`);
});

// Cerrar conexión a la base de datos al terminar
process.on('SIGINT', () => {
    console.log('\nApagando servidor...');
    process.exit(0);
});