import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({
    role_name:{
        type: String,
        required: true,
    },
    value:{
        type:Number,
        required: true,
    },
}, { timestamps: true });

const Roles = mongoose.model("Roles", roleSchema);
export default Roles;  