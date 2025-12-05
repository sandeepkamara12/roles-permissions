import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    mobile: {
        type: String,
        required: function () {
            return this.provider === "local";
        },
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: function () {
            return this.provider === "local";
        },
        minlength: 6,
        trim: true
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'subadmin', 'editor'],
        default: 'user'
    },
    is_verified: {
        type: Boolean,
        default: false,
        required: false
    },
    image: {
        type: String,
        default: "",
        required: function () {
            return this.provider === "local";
        },
    },
    image_public_id: { type: String, default: null },
    provider: {
        type: String,
        enum: ["local", "google", "admin"],
        default: "local"
    },
}, { timestamps: true });
const Users = mongoose.model("Users", userSchema);
export default Users;