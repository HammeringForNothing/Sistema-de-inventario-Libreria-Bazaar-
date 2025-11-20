const db = require('../config/database');

const productosController = {
    // Obtener todos los productos
    getAll: (req, res) => {
        const sql = `
            SELECT p.*, c.nombre as categoria, pr.nombre as proveedor 
            FROM productos p 
            LEFT JOIN categorias c ON p.categoria_id = c.id 
            LEFT JOIN proveedores pr ON p.proveedor_id = pr.id
            WHERE p.activo = 1
            ORDER BY p.nombre
        `;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo productos:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Obtener un producto por ID
    getById: (req, res) => {
        const sql = `
            SELECT p.*, c.nombre as categoria, pr.nombre as proveedor 
            FROM productos p 
            LEFT JOIN categorias c ON p.categoria_id = c.id 
            LEFT JOIN proveedores pr ON p.proveedor_id = pr.id
            WHERE p.id = ? AND p.activo = 1
        `;
        
        db.get(sql, [req.params.id], (err, row) => {
            if (err) {
                console.error('Error obteniendo producto:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            
            if (!row) {
                return res.status(404).json({ error: 'Producto no encontrado' });
            }
            
            res.json({ success: true, data: row });
        });
    },

    // Crear nuevo producto
    create: (req, res) => {
        const { nombre, descripcion, precio_venta, precio_compra, stock, stock_minimo, categoria_id, proveedor_id, fecha_caducidad, codigo_barras } = req.body;
        
        if (!nombre || !precio_venta || !precio_compra) {
            return res.status(400).json({ error: 'Nombre, precio_venta y precio_compra son obligatorios' });
        }
        
        const sql = `INSERT INTO productos (nombre, descripcion, precio_venta, precio_compra, stock, stock_minimo, categoria_id, proveedor_id, fecha_caducidad, codigo_barras) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        
        db.run(sql, [nombre, descripcion, precio_venta, precio_compra, stock || 0, stock_minimo || 0, categoria_id, proveedor_id, fecha_caducidad, codigo_barras], function(err) {
            if (err) {
                console.error('Error creando producto:', err.message);
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).json({ error: 'El código de barras ya existe' });
                }
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, id: this.lastID, message: 'Producto creado exitosamente' });
        });
    },

    // Actualizar producto
    update: (req, res) => {
        const { nombre, descripcion, precio_venta, precio_compra, stock, stock_minimo, categoria_id, proveedor_id, fecha_caducidad, codigo_barras } = req.body;
        
        const sql = `UPDATE productos 
                     SET nombre=?, descripcion=?, precio_venta=?, precio_compra=?, stock=?, stock_minimo=?, 
                         categoria_id=?, proveedor_id=?, fecha_caducidad=?, codigo_barras=?, updated_at=CURRENT_TIMESTAMP 
                     WHERE id=? AND activo=1`;
        
        db.run(sql, [nombre, descripcion, precio_venta, precio_compra, stock, stock_minimo, categoria_id, proveedor_id, fecha_caducidad, codigo_barras, req.params.id], function(err) {
            if (err) {
                console.error('Error actualizando producto:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Producto no encontrado' });
            }
            
            res.json({ success: true, message: 'Producto actualizado exitosamente' });
        });
    },

    // Eliminar producto (soft delete)
    delete: (req, res) => {
        const sql = `UPDATE productos SET activo=0, updated_at=CURRENT_TIMESTAMP WHERE id=?`;
        
        db.run(sql, [req.params.id], function(err) {
            if (err) {
                console.error('Error eliminando producto:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Producto no encontrado' });
            }
            
            res.json({ success: true, message: 'Producto eliminado exitosamente' });
        });
    }
};

module.exports = productosController;