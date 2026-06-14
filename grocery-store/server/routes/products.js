const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect, sellerAuth } = require('../middleware/auth');

router.route('/').get(getProducts).post(protect, sellerAuth, createProduct);
router
  .route('/:id')
  .get(getProductById)
  .put(protect, sellerAuth, updateProduct)
  .delete(protect, sellerAuth, deleteProduct);

module.exports = router;
