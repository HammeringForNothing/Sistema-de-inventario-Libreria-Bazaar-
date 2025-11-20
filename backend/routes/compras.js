const express = require('express');
const router = express.Router();
const comprasController = require('../controllers/comprasController');

router.get('/', comprasController.getAll);
router.post('/', comprasController.create);
router.delete('/:id', comprasController.cancel);

module.exports = router;