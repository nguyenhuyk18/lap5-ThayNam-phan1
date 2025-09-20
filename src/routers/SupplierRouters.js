const express = require('express');
const router = express.Router();

const SupplierController = require('../controllers/SupplierController');

const { listSuppliers, addSupplier, editSupplier } = require('../services/SupplierService');


// router.get('/supplier/edit.html')
// router.get('/supplier/add.html')



router.get('/api/v1/supplier', SupplierController.getAll);
router.get('/api/v1/supplier/:id', SupplierController.findSupplier);
router.post('/api/v1/supplier', SupplierController.createSupplier);
router.put('/api/v1/supplier/:id', SupplierController.updateSupplier);
router.delete('/api/v1/supplier/:id', SupplierController.deleteSupplier);


router.get('/supplier', listSuppliers)
router.get('/supplier/add.html', addSupplier);
router.get('/supplier/edit/:id', editSupplier);
// router.get('/supplier/add.html', addSupplier);

module.exports = router;