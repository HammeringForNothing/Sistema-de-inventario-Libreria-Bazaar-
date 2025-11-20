const db = require('../config/database');

const reportesController = {
    // Productos con stock bajo
    stockBajo: (req, res) => {
        const sql = `
            SELECT p.*, c.nombre as categoria 
            FROM productos p 
            LEFT JOIN categorias c ON p.categoria_id = c.id
            WHERE p.stock <= p.stock_minimo AND p.activo = 1
            ORDER BY p.stock ASC
        `;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo reporte de stock bajo:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Productos próximos a caducar
    productosCaducados: (req, res) => {
        const sql = `
            SELECT p.*, c.nombre as categoria,
                   julianday(p.fecha_caducidad) - julianday('now') as dias_restantes
            FROM productos p 
            LEFT JOIN categorias c ON p.categoria_id = c.id
            WHERE p.fecha_caducidad IS NOT NULL 
              AND p.fecha_caducidad <= date('now', '+30 days')
              AND p.activo = 1
            ORDER BY p.fecha_caducidad ASC
        `;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo reporte de productos caducados:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Estadísticas del dashboard
    estadisticas: (req, res) => {
        const estadisticas = {};
        
        // Contar productos totales
        db.get(`SELECT COUNT(*) as total FROM productos WHERE activo = 1`, [], (err, row) => {
            if (err) {
                console.error('Error contando productos:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            estadisticas.totalProductos = row.total;
            
            // Contar productos con stock bajo
            db.get(`SELECT COUNT(*) as total FROM productos WHERE stock <= stock_minimo AND activo = 1`, [], (err, row) => {
                if (err) {
                    console.error('Error contando stock bajo:', err.message);
                    return res.status(500).json({ error: 'Error interno del servidor' });
                }
                estadisticas.stockBajo = row.total;
                
                // Ventas del día
                db.get(`SELECT COUNT(*) as total, COALESCE(SUM(total), 0) as monto FROM ventas WHERE date(fecha) = date('now')`, [], (err, row) => {
                    if (err) {
                        console.error('Error contando ventas del día:', err.message);
                        return res.status(500).json({ error: 'Error interno del servidor' });
                    }
                    estadisticas.ventasHoy = row.total;
                    estadisticas.montoVentasHoy = row.monto;
                    
                    // Productos caducados
                    db.get(`SELECT COUNT(*) as total FROM productos WHERE fecha_caducidad < date('now') AND activo = 1`, [], (err, row) => {
                        if (err) {
                            console.error('Error contando productos caducados:', err.message);
                            return res.status(500).json({ error: 'Error interno del servidor' });
                        }
                        estadisticas.productosCaducados = row.total;
                        
                        res.json({ success: true, data: estadisticas });
                    });
                });
            });
        });
    }
};

module.exports = reportesController;