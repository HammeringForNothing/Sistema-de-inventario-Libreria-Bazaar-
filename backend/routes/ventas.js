const express = require('express');
const router = express.Router();
const ventasController = require('../controllers/ventasController');

router.get('/', ventasController.getAll);
router.post('/', ventasController.create);
router.delete('/:id', ventasController.cancel);

module.exports = router;