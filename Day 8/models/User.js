const mongoose = require("mongoose");

// 1. Create User Schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    age: {
        type: Number,
        required: true
    },

    role: {
        type: String,
        enum: ["student", "faculty"],
        default: "student"
    }
});

// 2. Create User Model
const User = mongoose.models.User || mongoose.model("User", userSchema);

// 3. Export User Model
module.exports = User; 