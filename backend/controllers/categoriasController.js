const db = require('../config/database');

const categoriasController = {
    // Obtener todas las categorías
    getAll: (req, res) => {
        const sql = `SELECT * FROM categorias ORDER BY nombre`;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo categorías:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Crear nueva categoría
    create: (req, res) => {
        const { nombre, descripcion } = req.body;
        
        if (!nombre) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }
        
        const sql = `INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)`;
        
        db.run(sql, [nombre, descripcion], function(err) {
            if (err) {
                console.error('Error creando categoría:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, id: this.lastID, message: 'Categoría creada exitosamente' });
        });
    }
};

module.exports = categoriasController;