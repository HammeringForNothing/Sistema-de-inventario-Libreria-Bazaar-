const express = require('express');
const router = express.Router();
const reportesController = require('../controllers/reportesController');

router.get('/stock-bajo', reportesController.stockBajo);
router.get('/productos-caducados', reportesController.productosCaducados);
router.get('/estadisticas', reportesController.estadisticas);

module.exports = router;