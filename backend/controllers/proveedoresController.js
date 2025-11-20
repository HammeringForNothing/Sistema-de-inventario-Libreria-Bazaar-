const db = require('../config/database');

const proveedoresController = {
    // Obtener todos los proveedores
    getAll: (req, res) => {
        const sql = `SELECT * FROM proveedores ORDER BY nombre`;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo proveedores:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Crear nuevo proveedor
    create: (req, res) => {
        const { nombre, contacto, telefono, direccion, email } = req.body;
        
        if (!nombre) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }
        
        const sql = `INSERT INTO proveedores (nombre, contacto, telefono, direccion, email) VALUES (?, ?, ?, ?, ?)`;
        
        db.run(sql, [nombre, contacto, telefono, direccion, email], function(err) {
            if (err) {
                console.error('Error creando proveedor:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, id: this.lastID, message: 'Proveedor creado exitosamente' });
        });
    }
,

    // Obtener un proveedor por ID
    getById: (req, res) => {
        const sql = `SELECT * FROM proveedores WHERE id = ?`;
        db.get(sql, [req.params.id], (err, row) => {
            if (err) {
                console.error('Error obteniendo proveedor:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            if (!row) return res.status(404).json({ error: 'Proveedor no encontrado' });
            res.json({ success: true, data: row });
        });
    },

    // Actualizar proveedor
    update: (req, res) => {
        const { nombre, contacto, telefono, direccion, email } = req.body;
        if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });

        const sql = `UPDATE proveedores SET nombre = ?, contacto = ?, telefono = ?, direccion = ?, email = ?, created_at = created_at WHERE id = ?`;
        // Nota: no actualizamos created_at; kept placeholder to keep query shape
        db.run(sql, [nombre, contacto, telefono, direccion, email, req.params.id], function(err) {
            if (err) {
                console.error('Error actualizando proveedor:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            if (this.changes === 0) return res.status(404).json({ error: 'Proveedor no encontrado' });
            res.json({ success: true, message: 'Proveedor actualizado exitosamente' });
        });
    },

    // Eliminar proveedor
    delete: (req, res) => {
        const sql = `DELETE FROM proveedores WHERE id = ?`;
        db.run(sql, [req.params.id], function(err) {
            if (err) {
                console.error('Error eliminando proveedor:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            if (this.changes === 0) return res.status(404).json({ error: 'Proveedor no encontrado' });
            res.json({ success: true, message: 'Proveedor eliminado exitosamente' });
        });
    }
};

module.exports = proveedoresController;