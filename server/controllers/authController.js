const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register a new user
const register = async (req, res) => {
    try {
        // Get user data
        const { fullName, email, password } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword
        });

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Remove password from user object
        const { password: _, ...userData } = user._doc;

        // Send response
        res.status(201).json({
            message: "User registered successfully",
            token,
            user: userData
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Login user
const login = async (req, res) => {
    try {
        // Get login data
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Remove password from user object
        const { password: _, ...userData } = user._doc;

        // Send response
        res.status(200).json({
            message: "Login successful",
            token,
            user: userData
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Logout user
const logout = (req, res) => {

    // JWT logout is handled by the client
    res.status(200).json({
        message: "Logged out successfully"
    });

};

// Verify JWT token
const verifyToken = (req, res, next) => {
    try {

        // Get authorization header
        const authHeader = req.headers.authorization;

        // Check if token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied"
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Save user data
        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
};

// Check user role
const authorizeRole = (...roles) => {
    return (req, res, next) => {

        // Check user role
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden"
            });
        }

        next();
    };
};

module.exports = {
    register,
    login,
    logout,
    verifyToken,
    authorizeRole
};