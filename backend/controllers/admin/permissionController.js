import { validationResult } from "express-validator";
import Permission from "../../models/permissionModel.js";
import mongoose from "mongoose";

export const addPermissionController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { permission_name } = req.body;

        const isPermissionExist = await Permission.findOne({
            permission_name: {
                $regex: permission_name,
                $options: 'i'
            }
        });
        if (isPermissionExist) {
            return res.status(400).json({
                success: false,
                message: "Permission already exists",
            });
        }

        let newPermission = {
            permission_name
        };

        if (req.body.is_default) {
            newPermission.is_default = parseInt(req.body.is_default);
        }

        const savedPermission = await new Permission(newPermission).save();

        return res.status(200).json({ success: true, message: "Permission added successfully", permission: savedPermission });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getPermissionsController = async (req, res) => {
    try {
        const permissions = await Permission.find({});
        return res.status(200).json({
            success: true,
            message: "Permissions fetched successfully",
            permissions,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deletePermissionController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }

        const { id } = req.body;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const deletedPermission = await Permission.findByIdAndDelete({ _id: id });

        if (!deletedPermission) {
            return res.status(400).json({
                success: false,
                message: "Permission does not exist",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Permission deleted successfully",
            permission: deletedPermission,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updatePermissionController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { permission_name, id } = req.body;

        // Check the valid ObjectId to update the permission
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        //Check either permission exists or not
        const isPermissionExist = await Permission.findOne({ _id: id });
        if (!isPermissionExist) {
            return res.status(400).json({
                success: false,
                message: "Permission does not exist",
            });
        }

        //Check either permission name exists or not to avoid the duplicate permission name
        const isPermissionNameExist = await Permission.findOne({
            _id: { $ne: id },
            permission_name: {
                $regex: permission_name,
                $options: 'i'
            }
        });
        if (isPermissionNameExist) {
            return res.status(400).json({
                success: false,
                message: "Permission name already exists",
            });
        }

        let newPermission = {
            permission_name
        };

        if (req.body.is_default !== null) {
            newPermission.is_default = parseInt(req.body.is_default);
        }

        const updatedPermission = await Permission.findByIdAndUpdate({ _id: id }, { $set: newPermission }, { new: true });

        return res.status(200).json({ success: true, message: "Permission updated successfully", permission: updatedPermission });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
