const db = require('../config/database');

const clientesController = {
    // Obtener todos los clientes
    getAll: (req, res) => {
        const sql = `SELECT * FROM clientes ORDER BY nombre`;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo clientes:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Crear nuevo cliente
    create: (req, res) => {
        const { nombre, email, telefono, direccion } = req.body;
        
        if (!nombre) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }
        
        const sql = `INSERT INTO clientes (nombre, email, telefono, direccion) VALUES (?, ?, ?, ?)`;
        
        db.run(sql, [nombre, email, telefono, direccion], function(err) {
            if (err) {
                console.error('Error creando cliente:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, id: this.lastID, message: 'Cliente creado exitosamente' });
        });
    }
,

    // Obtener un cliente por ID
    getById: (req, res) => {
        const sql = `SELECT * FROM clientes WHERE id = ?`;
        db.get(sql, [req.params.id], (err, row) => {
            if (err) {
                console.error('Error obteniendo cliente:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            if (!row) return res.status(404).json({ error: 'Cliente no encontrado' });
            res.json({ success: true, data: row });
        });
    },

    // Actualizar cliente
    update: (req, res) => {
        const { nombre, email, telefono, direccion } = req.body;
        if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });

        const sql = `UPDATE clientes SET nombre = ?, email = ?, telefono = ?, direccion = ? WHERE id = ?`;
        db.run(sql, [nombre, email, telefono, direccion, req.params.id], function(err) {
            if (err) {
                console.error('Error actualizando cliente:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            if (this.changes === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
            res.json({ success: true, message: 'Cliente actualizado exitosamente' });
        });
    },

    // Eliminar cliente
    delete: (req, res) => {
        const sql = `DELETE FROM clientes WHERE id = ?`;
        db.run(sql, [req.params.id], function(err) {
            if (err) {
                console.error('Error eliminando cliente:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            if (this.changes === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
            res.json({ success: true, message: 'Cliente eliminado exitosamente' });
        });
    }
};

module.exports = clientesController;