const db = require('../config/database');

const comprasController = {
    // Obtener todas las compras
    getAll: (req, res) => {
        const sql = `
            SELECT c.*, p.nombre as proveedor 
            FROM compras c 
            LEFT JOIN proveedores p ON c.proveedor_id = p.id
            ORDER BY c.fecha DESC
        `;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                console.error('Error obteniendo compras:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }
            res.json({ success: true, data: rows });
        });
    },

    // Crear nueva compra
    create: (req, res) => {
        const { proveedor_id, detalles } = req.body;
        
        if (!detalles || !Array.isArray(detalles) || detalles.length === 0) {
            return res.status(400).json({ error: 'La compra debe tener al menos un producto' });
        }
        
        // Calcular total
        const total = detalles.reduce((sum, detalle) => sum + (detalle.cantidad * detalle.precio_unitario), 0);
        
        // Iniciar transacción
        db.serialize(() => {
            // Insertar compra
            db.run(`INSERT INTO compras (proveedor_id, total) VALUES (?, ?)`, [proveedor_id, total], function(err) {
                if (err) {
                    console.error('Error creando compra:', err.message);
                    return res.status(500).json({ error: 'Error interno del servidor' });
                }
                
                const compraId = this.lastID;
                let errorOcurred = false;
                
                // Insertar detalles y actualizar stock
                const stmt = db.prepare(`INSERT INTO compra_detalles (compra_id, producto_id, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)`);
                
                detalles.forEach(detalle => {
                    const subtotal = detalle.cantidad * detalle.precio_unitario;
                    stmt.run([compraId, detalle.producto_id, detalle.cantidad, detalle.precio_unitario, subtotal], (err) => {
                        if (err) {
                            console.error('Error insertando detalle de compra:', err.message);
                            errorOcurred = true;
                        }
                    });
                    
                    // Actualizar stock
                    db.run(`UPDATE productos SET stock = stock + ? WHERE id = ?`, [detalle.cantidad, detalle.producto_id], (err) => {
                        if (err) {
                            console.error('Error actualizando stock:', err.message);
                            errorOcurred = true;
                        }
                    });
                });
                
                stmt.finalize((err) => {
                    if (err || errorOcurred) {
                        // Revertir la transacción en caso de error
                        db.run(`DELETE FROM compras WHERE id = ?`, [compraId], () => {
                            res.status(500).json({ error: 'Error procesando la compra' });
                        });
                    } else {
                        res.json({ success: true, id: compraId, message: 'Compra registrada exitosamente' });
                    }
                });
            });
        });
    }
};

// Cancelar (anular) una compra: marcar estado y revertir aumento de stock
comprasController.cancel = (req, res) => {
    const compraId = req.params.id;
    db.serialize(() => {
        db.all(`SELECT producto_id, cantidad FROM compra_detalles WHERE compra_id = ?`, [compraId], (err, rows) => {
            if (err) {
                console.error('Error obteniendo detalles de compra:', err.message);
                return res.status(500).json({ error: 'Error interno del servidor' });
            }

            const updates = rows.map(r => {
                return new Promise((resolve) => {
                    // Restar la cantidad, evitando valores negativos
                    db.get(`SELECT stock FROM productos WHERE id = ?`, [r.producto_id], (err, row) => {
                        if (err) { console.error('Error leyendo stock:', err.message); return resolve(); }
                        const current = row ? row.stock || 0 : 0;
                        const nuevo = Math.max(0, current - r.cantidad);
                        db.run(`UPDATE productos SET stock = ? WHERE id = ?`, [nuevo, r.producto_id], (err) => {
                            if (err) console.error('Error ajustando stock:', err.message);
                            resolve();
                        });
                    });
                });
            });

            Promise.all(updates).then(() => {
                db.run(`UPDATE compras SET estado = 'cancelada' WHERE id = ?`, [compraId], function(err) {
                    if (err) {
                        console.error('Error cancelando compra:', err.message);
                        return res.status(500).json({ error: 'Error interno del servidor' });
                    }
                    if (this.changes === 0) return res.status(404).json({ error: 'Compra no encontrada' });
                    res.json({ success: true, message: 'Compra cancelada y stock ajustado' });
                });
            });
        });
    });
};

module.exports = comprasController;