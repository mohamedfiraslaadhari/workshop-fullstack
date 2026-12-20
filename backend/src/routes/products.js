const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');

router.get('/', ctrl.listProducts);
router.get('/:id', ctrl.getProduct);
router.post('/', ctrl.createProduct);
router.delete('/:id', ctrl.deleteProduct);

module.exports = router;