const express = require('express');
const router = express.Router();

const ProductController = require('../controllers/ProductController');
const { listProduct, addProduct, editProduct } = require('../services/ProductService');





router.get('/api/v1/product', ProductController.getAll);

router.get('/api/v1/product/:id', ProductController.findProduct);

router.post('/api/v1/product', ProductController.createProduct);
router.put('/api/v1/product/:id', ProductController.updateProduct);
router.delete('/api/v1/product/:id', ProductController.deleteProduct);


router.get('/product', listProduct);
router.get('/product/add.html', addProduct);
router.get('/product/edit/:id', editProduct);
module.exports = router;