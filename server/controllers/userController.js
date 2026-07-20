const User = require("../models/User");
const bcrypt = require("bcryptjs");


const getUsers = async (req, res) => {
    try {

        const users = await User.find().select("-password");

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


const getUserById = async (req, res) => {

    try {

        const user = await User.findById(req.params.id).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const createUser = async (req, res) => {

    try {

        const { fullName, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
            role
        });

        const { password: _, ...userData } = user._doc;

        res.status(201).json({
            message: "User created successfully",
            user: userData
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const updateUser = async (req, res) => {

    try {

        const {
            fullName,
            email,
            password,
            role
        } = req.body;

        const updatedData = {
            fullName,
            email,
            role
        };

        // تحديث كلمة المرور فقط إذا تم إدخالها
        if (password && password.trim() !== "") {

            updatedData.password = await bcrypt.hash(password, 10);

        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const deleteUser = async (req, res) => {

    try {

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const updateProfile = async (req, res) => {

    try {

        delete req.body.role;

        if (req.body.password && req.body.password.trim() !== "") {

            req.body.password = await bcrypt.hash(req.body.password, 10);

        } else {

            delete req.body.password;

        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json({
            message: "Profile updated successfully",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    updateProfile
};