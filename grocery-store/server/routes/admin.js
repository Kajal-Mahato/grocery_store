const express = require('express');
const router = express.Router();
const {
  getUsers,
  deleteUser,
  updateUserRole,
  createCategory,
  getCategories,
  deleteCategory
} = require('../controllers/adminController');
const { protect, adminAuth } = require('../middleware/auth');

// User Management
router.route('/users').get(protect, adminAuth, getUsers);
router.route('/users/:id').delete(protect, adminAuth, deleteUser);
router.route('/users/:id/role').put(protect, adminAuth, updateUserRole);

// Category Management
router.route('/categories').post(protect, adminAuth, createCategory).get(getCategories);
router.route('/categories/:id').delete(protect, adminAuth, deleteCategory);

module.exports = router;
