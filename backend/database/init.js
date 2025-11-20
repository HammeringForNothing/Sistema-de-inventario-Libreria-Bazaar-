const db = require('../config/database');

function inicializarBaseDeDatos() {
    console.log('Inicializando base de datos...');
    
    const queries = [
        `CREATE TABLE IF NOT EXISTS categorias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL UNIQUE,
            descripcion TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`,
        
        `CREATE TABLE IF NOT EXISTS proveedores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            contacto TEXT,
            telefono TEXT,
            direccion TEXT,
            email TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`,
        
        `CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            descripcion TEXT,
            precio_venta REAL NOT NULL CHECK(precio_venta >= 0),
            precio_compra REAL NOT NULL CHECK(precio_compra >= 0),
            stock INTEGER DEFAULT 0 CHECK(stock >= 0),
            stock_minimo INTEGER DEFAULT 0 CHECK(stock_minimo >= 0),
            categoria_id INTEGER,
            proveedor_id INTEGER,
            fecha_caducidad DATE,
            codigo_barras TEXT UNIQUE,
            activo BOOLEAN DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (categoria_id) REFERENCES categorias(id),
            FOREIGN KEY (proveedor_id) REFERENCES proveedores(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS clientes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            email TEXT,
            telefono TEXT,
            direccion TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`,
        
        `CREATE TABLE IF NOT EXISTS ventas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            cliente_id INTEGER,
            total REAL NOT NULL CHECK(total >= 0),
            estado TEXT DEFAULT 'completada',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (cliente_id) REFERENCES clientes(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS venta_detalles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            venta_id INTEGER,
            producto_id INTEGER,
            cantidad INTEGER NOT NULL CHECK(cantidad > 0),
            precio_unitario REAL NOT NULL CHECK(precio_unitario >= 0),
            subtotal REAL NOT NULL CHECK(subtotal >= 0),
            FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
            FOREIGN KEY (producto_id) REFERENCES productos(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS compras (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            proveedor_id INTEGER,
            total REAL NOT NULL CHECK(total >= 0),
            estado TEXT DEFAULT 'completada',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (proveedor_id) REFERENCES proveedores(id)
        )`,
        
        `CREATE TABLE IF NOT EXISTS compra_detalles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            compra_id INTEGER,
            producto_id INTEGER,
            cantidad INTEGER NOT NULL CHECK(cantidad > 0),
            precio_unitario REAL NOT NULL CHECK(precio_unitario >= 0),
            subtotal REAL NOT NULL CHECK(subtotal >= 0),
            FOREIGN KEY (compra_id) REFERENCES compras(id) ON DELETE CASCADE,
            FOREIGN KEY (producto_id) REFERENCES productos(id)
        )`
    ];

    let completed = 0;
    queries.forEach((query, index) => {
        db.run(query, (err) => {
            if (err) {
                console.error(`Error al crear tabla ${index + 1}:`, err.message);
            } else {
                completed++;
                console.log(`Tabla ${index + 1} creada/verificada correctamente`);
            }
            
            if (completed === queries.length) {
                console.log('Todas las tablas han sido inicializadas');
                insertarDatosEjemplo();
            }
        });
    });
}

function insertarDatosEjemplo() {
    console.log('Insertando datos de ejemplo...');
    
    // Insertar categorías
    const categorias = [
        ['Útiles Escolares', 'Materiales para uso escolar'],
        ['Útiles de Oficina', 'Materiales para uso de oficina'],
        ['Golosinas', 'Productos alimenticios dulces'],
        ['Material de Escritura', 'Lápices, bolígrafos, marcadores'],
        ['Papelería', 'Cuadernos, blocks, hojas']
    ];
    
    categorias.forEach(categoria => {
        db.run(
            `INSERT OR IGNORE INTO categorias (nombre, descripcion) VALUES (?, ?)`,
            categoria
        );
    });
    
    // Insertar proveedores
    const proveedores = [
        ['Distribuidora Escolar Perú', 'Juan Pérez', '987654321', 'Av. Ejemplo 123', 'contacto@distribuidora.com'],
        ['Golosinas Dulce Sabor', 'María García', '987654322', 'Calle Dulzura 456', 'ventas@dulcesabor.com'],
        ['Oficina Moderna SAC', 'Carlos López', '987654323', 'Jr. Oficina 789', 'info@oficinamoderna.com']
    ];
    
    proveedores.forEach(proveedor => {
        // Insertar proveedor solo si no existe uno con el mismo nombre y telefono
        db.get(`SELECT id FROM proveedores WHERE nombre = ? AND telefono = ?`, [proveedor[0], proveedor[2]], (err, row) => {
            if (err) return console.error('Error verificando proveedor existente:', err.message);
            if (!row) {
                db.run(`INSERT INTO proveedores (nombre, contacto, telefono, direccion, email) VALUES (?, ?, ?, ?, ?)`, proveedor, (err) => {
                    if (err) console.error('Error insertando proveedor de ejemplo:', err.message);
                });
            }
        });
    });
    
    // Insertar productos después de un breve delay
    setTimeout(() => {
        const productos = [
            ['Lápiz HB', 'Lápiz grafito calidad premium', 1.50, 0.80, 100, 20, 1, 1, null, '750100000001'],
            ['Cuaderno Cuadriculado', 'Cuaderno 100 hojas cuadriculado', 8.00, 4.50, 50, 10, 5, 1, null, '750100000002'],
            ['Chocolate', 'Tableta de chocolate 50g', 3.50, 2.00, 30, 15, 3, 2, '2024-12-31', '750100000003'],
            ['Bolígrafo Azul', 'Bolígrafo punta media azul', 2.00, 1.00, 80, 25, 4, 3, null, '750100000004'],
            ['Goma de Borrar', 'Goma blanca para lápiz', 1.00, 0.50, 60, 15, 1, 1, null, '750100000005']
        ];
        
        productos.forEach(producto => {
            db.run(
                `INSERT OR IGNORE INTO productos (nombre, descripcion, precio_venta, precio_compra, stock, stock_minimo, categoria_id, proveedor_id, fecha_caducidad, codigo_barras) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                producto
            );
        });
        
        // Insertar cliente genérico si no existe (por nombre o email)
        const cliente = ['Cliente General', 'cliente@general.com', '000000000', 'Dirección no especificada'];
        db.get(`SELECT id FROM clientes WHERE nombre = ? OR email = ?`, [cliente[0], cliente[1]], (err, row) => {
            if (err) return console.error('Error verificando cliente existente:', err.message);
            if (!row) {
                db.run(`INSERT INTO clientes (nombre, email, telefono, direccion) VALUES (?, ?, ?, ?)`, cliente, (err) => {
                    if (err) console.error('Error insertando cliente de ejemplo:', err.message);
                });
            }
        });
        
        console.log('Datos de ejemplo insertados correctamente');
    }, 1000);
}

module.exports = { inicializarBaseDeDatos };