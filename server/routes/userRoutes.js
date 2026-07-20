const express = require("express");
const router = express.Router();

const {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    updateProfile
} = require("../controllers/userController");

const {
    verifyToken,
    authorizeRole
} = require("../controllers/authController");

// Get all users
router.get(
    "/",
    verifyToken,
    authorizeRole("Admin"),
    getUsers
);

// Update logged in user profile
router.put(
    "/profile",
    verifyToken,
    updateProfile
);

// Get user by ID
router.get(
    "/:id",
    verifyToken,
    authorizeRole("Admin"),
    getUserById
);

// Create a new user
router.post(
    "/",
    verifyToken,
    authorizeRole("Admin"),
    createUser
);

// Update user
router.put(
    "/:id",
    verifyToken,
    authorizeRole("Admin"),
    updateUser
);

// Delete user
router.delete(
    "/:id",
    verifyToken,
    authorizeRole("Admin"),
    deleteUser
);

module.exports = router;