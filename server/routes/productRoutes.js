const express = require("express");
const router = express.Router();

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const {
    verifyToken
} = require("../controllers/authController");

// Get all products
router.get(
    "/",
    verifyToken,
    getProducts
);

// Get product by ID
router.get(
    "/:id",
    verifyToken,
    getProductById
);

// Create product
router.post(
    "/",
    verifyToken,
    createProduct
);

// Update product
router.put(
    "/:id",
    verifyToken,
    updateProduct
);

// Delete product
router.delete(
    "/:id",
    verifyToken,
    deleteProduct
);

module.exports = router;