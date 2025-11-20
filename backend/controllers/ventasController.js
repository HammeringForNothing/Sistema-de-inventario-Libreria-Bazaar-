const db = require('../config/database');

const ventasController = {
    // Obtener todas las ventas
    getAll: (req, res) => {
        const sql = `
            SELECT v.*, c.nombre as cliente 
            FROM ventas v 
            LEFT JOIN clientes c ON v.cliente_id = c.id
            ORDER BY v.fecha DESC
        `;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo ventas:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Crear nueva venta
    create: (req, res) => {
        const { cliente_id, detalles } = req.body;
        
        if (!detalles || !Array.isArray(detalles) || detalles.length === 0) {
            return res.status(400).json({ error: 'La venta debe tener al menos un producto' });
        }
        
        // Calcular total
        const total = detalles.reduce((sum, detalle) => sum + (detalle.cantidad * detalle.precio_unitario), 0);
        
        // Iniciar transacción
        db.serialize(() => {
            // Insertar venta
            db.run(`INSERT INTO ventas (cliente_id, total) VALUES (?, ?)`, [cliente_id || 1, total], function(err) {
                if (err) {
                    console.error('Error creando venta:', err.message);
                    return res.status(500).json({ error: 'Error interno del servidor' });
                }
                
                const ventaId = this.lastID;
                let errorOcurred = false;
                
                // Insertar detalles y actualizar stock
                const stmt = db.prepare(`INSERT INTO venta_detalles (venta_id, producto_id, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)`);
                
                detalles.forEach(detalle => {
                    const subtotal = detalle.cantidad * detalle.precio_unitario;
                    stmt.run([ventaId, detalle.producto_id, detalle.cantidad, detalle.precio_unitario, subtotal], (err) => {
                        if (err) {
                            console.error('Error insertando detalle de venta:', err.message);
                            errorOcurred = true;
                        }
                    });
                    
                    // Actualizar stock
                    db.run(`UPDATE productos SET stock = stock - ? WHERE id = ?`, [detalle.cantidad, detalle.producto_id], (err) => {
                        if (err) {
                            console.error('Error actualizando stock:', err.message);
                            errorOcurred = true;
                        }
                    });
                });
                
                stmt.finalize((err) => {
                    if (err || errorOcurred) {
                        // Revertir la transacción en caso de error
                        db.run(`DELETE FROM ventas WHERE id = ?`, [ventaId], () => {
                            res.status(500).json({ error: 'Error procesando la venta' });
                        });
                    } else {
                        res.json({ success: true, id: ventaId, message: 'Venta registrada exitosamente' });
                    }
                });
            });
        });
    }
};

// Cancelar (anular) una venta: marcar estado y restaurar stock
ventasController.cancel = (req, res) => {
    const ventaId = req.params.id;
    db.serialize(() => {
        // Obtener detalles de la venta
        db.all(`SELECT producto_id, cantidad FROM venta_detalles WHERE venta_id = ?`, [ventaId], (err, rows) => {
            if (err) {
                console.error('Error obteniendo detalles de venta:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }

            // Restaurar stock para cada detalle
            const updates = rows.map(r => {
                return new Promise((resolve) => {
                    db.run(`UPDATE productos SET stock = stock + ? WHERE id = ?`, [r.cantidad, r.producto_id], (err) => {
                        if (err) console.error('Error restaurando stock:', err.message);
                        resolve();
                    });
                });
            });

            Promise.all(updates).then(() => {
                // Marcar venta como cancelada
                db.run(`UPDATE ventas SET estado = 'cancelada' WHERE id = ?`, [ventaId], function(err) {
                    if (err) {
                        console.error('Error cancelando venta:', err.message);
                        return res.status(500).json({ error: 'Error interno del servidor' });
                    }
                    if (this.changes === 0) return res.status(404).json({ error: 'Venta no encontrada' });
                    res.json({ success: true, message: 'Venta cancelada y stock restaurado' });
                });
            });
        });
    });
};

module.exports = ventasController;