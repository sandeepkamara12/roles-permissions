import { validationResult } from "express-validator";
import Category from "../../models/categoryModel.js";
import mongoose from "mongoose";

export const addCategoryController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { name } = req.body;

        const isCategoryExist = await Category.findOne({
            name: {
                $regex: name,
                $options: 'i'
            }
        });
        if (isCategoryExist) {
            return res.status(400).json({
                success: false,
                message: "Category already exists",
            });
        }

        const savedCategory = await new Category({ name }).save();

        return res.status(200).json({ success: true, message: "Category added successfully", categories: savedCategory });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getCategoriesController = async (req, res) => {
    try {
        const categories = await Category.find({});
        return res.status(200).json({
            success: true,
            message: "Categories fetched successfully",
            categories,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deleteCategoryController = async (req, res) => {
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
        const deletedCategory = await Category.findByIdAndDelete({ _id: id });

        if (!deletedCategory) {
            return res.status(400).json({
                success: false,
                message: "Category does not exist",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            category: deletedCategory,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updateCategoryController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { name, id } = req.body;

        // Check the valid ObjectId to update the permission
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        //Check either permission exists or not
        const isCategoryExist = await Category.findOne({ _id: id });
        if (!isCategoryExist) {
            return res.status(400).json({
                success: false,
                message: "Category does not exist",
            });
        }

        //Check either permission name exists or not to avoid the duplicate permission name
        const isCategoryNameExist = await Category.findOne({
            _id: { $ne: id }, name: {
                $regex: name,
                $options: 'i'
            }
        });
        if (isCategoryNameExist) {
            return res.status(400).json({
                success: false,
                message: "Category name already exists",
            });
        }

        const updatedCategory = await Category.findByIdAndUpdate({ _id: id }, { $set: {name} }, { new: true });

        return res.status(200).json({ success: true, message: "Category updated successfully", category: updatedCategory });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
