const Product = require("../models/Product");

// Get all products
const getProducts = async (req, res) => {
    try {

        // Get all products
        const products = await Product.find();

        // Send response
        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get product by ID
const getProductById = async (req, res) => {
    try {

        // Find product by ID
        const product = await Product.findById(req.params.id);

        // Check if product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send response
        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Create a new product
const createProduct = async (req, res) => {
    try {

        // Create product
        const product = await Product.create(req.body);

        // Send response
        res.status(201).json({
            message: "Product created successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update product
const updateProduct = async (req, res) => {
    try {

        // Update product
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        // Check if product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send response
        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete product
const deleteProduct = async (req, res) => {
    try {

        // Find and delete product
        const product = await Product.findByIdAndDelete(req.params.id);

        // Check if product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send response
        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};