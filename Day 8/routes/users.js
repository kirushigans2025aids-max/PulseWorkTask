const express = require("express");
const router = express.Router();

const User = require("../models/User");

// 1. CREATE USER - POST
router.post("/", async (req, res) => {
    try {
        const body = req.body && typeof req.body === "object" && !Array.isArray(req.body)
            ? req.body
            : {};
        const missingFields = ["name", "email", "age"].filter((field) => {
            const value = body[field];
            return value === undefined || value === null || String(value).trim() === "";
        });

        if (missingFields.length > 0) {
            return res.status(400).json({
                message: `Missing required fields: ${missingFields.join(", ")}`
            });
        }

        const { name, email, age, role } = body;

        const newUser = await User.create({
            name,
            email,
            age,
            role
        });

        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 2. GET ALL USERS - GET
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. GET USER BY ID - GET
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({
            message: "Invalid User ID"
        });
    }
});

// 4. UPDATE USER - PUT
router.put("/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. DELETE USER - DELETE
router.delete("/:id", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid User ID"
        });
    }
});

module.exports = router;