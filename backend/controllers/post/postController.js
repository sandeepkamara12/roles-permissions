import { validationResult } from "express-validator";
import Post from "../../models/postModel.js";
import Like from "../../models/likeModel.js";
import mongoose from "mongoose";
import Users from "../../models/userModel.js";

export const addPostController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { title, description } = req.body;

        let postObject = {
            title,
            description
        }

        if (req.body.categories !== null) {
            postObject.categories = req.body.categories
        }

        const savedPost = await new Post(postObject).save();

        const postWithCategoyData = await Post.findOne({
            _id: savedPost._id
        }).populate('categories');

        return res.status(200).json({ success: true, message: "Post added successfully", categories: postWithCategoyData });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getPostsController = async (req, res) => {
    try {
        const posts = await Post.find({}).populate("categories");
        return res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            posts,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deletePostController = async (req, res) => {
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
        const deletedPost = await Post.findByIdAndDelete({ _id: id });

        if (!deletedPost) {
            return res.status(400).json({
                success: false,
                message: "Post does not exist",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Post deleted successfully",
            post: deletedPost,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updatePostController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { title, id, description } = req.body;

        // Check the valid ObjectId to update the permission
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        //Check either permission exists or not
        const isPostExist = await Post.findOne({ _id: id });
        if (!isPostExist) {
            return res.status(400).json({
                success: false,
                message: "Post does not exist",
            });
        }

        let postObject = {
            title,
            description
        };

        if (req.body.categories) {
            postObject.categories = req.body.categories
        }

        const updatedPost = await Post.findByIdAndUpdate({ _id: id }, { $set: postObject }, { new: true });

        if (!updatedPost) {
            return res.status(400).json({
                success: false,
                message: "Post does not exist",
            });
        }

        return res.status(200).json({ success: true, message: "Post updated successfully", post: updatedPost });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const likePostController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }

        const { user_id, post_id } = req.body;

        if (!mongoose.Types.ObjectId.isValid(user_id)) {
            return res.status(400).json({ error: 'Invalid User ID format' });
        }
        if (!mongoose.Types.ObjectId.isValid(post_id)) {
            return res.status(400).json({ error: 'Invalid Post ID format' });
        }

        const isUserExist = await Users.findOne({ _id: user_id });
        const isPostExist = await Post.findOne({ _id: post_id });
        if (isUserExist && isPostExist) {
            const isLiked = await Like.findOne({ user_id, post_id });
            if (isLiked) {
                return res.status(400).json({
                    success: false,
                    message: "Post already liked!",
                });
            }
            const newLike = await Like({ user_id, post_id }).save();
            return res.status(201).json({
                success: true,
                message: "Post liked!",
                like: newLike
            })
        }
        else {
            return res.status(400).json({
                success:false,
                message:"User & Post IDs do not exist"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export const unlikePostController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }

        const { user_id, post_id } = req.body;

        if (!mongoose.Types.ObjectId.isValid(user_id)) {
            return res.status(400).json({ error: 'Invalid User ID format' });
        }
        if (!mongoose.Types.ObjectId.isValid(post_id)) {
            return res.status(400).json({ error: 'Invalid Post ID format' });
        }

        const isUserExist = await Users.findOne({ _id: user_id });
        const isPostExist = await Post.findOne({ _id: post_id });

        if (isUserExist && isPostExist) {
            const isLiked = await Like.findOne({ user_id, post_id });
            if (!isLiked) {
                return res.status(400).json({
                    success: false,
                    message: "Please like Post first!",
                });
            }

            const unLike = await Like.deleteOne({ user_id, post_id });
            return res.status(201).json({
                success: true,
                message: "Post unliked!",
                like: unLike
            })
        }
        else {
            return res.status(400).json({
                success:false,
                message:"User & Post IDs do not exist"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export const countPostLikeController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }

        const { post_id } = req.body;

        if (!mongoose.Types.ObjectId.isValid(post_id)) {
            return res.status(400).json({ error: 'Invalid Post ID format' });
        }

        const isPostExist = await Post.findOne({ _id: post_id });

        if (isPostExist) {
            const countPostLike = await Like.findOne({ post_id }).countDocuments();
            // if (!isLiked) {
            //     return res.status(400).json({
            //         success: false,
            //         message: "Please like Post first!",
            //     });
            // }

            // const unLike = await Like.deleteOne({ user_id, post_id });
            return res.status(201).json({
                success: true,
                message: "Post Count!",
                likeCount: countPostLike
            })
        }
        else {
            return res.status(400).json({
                success:false,
                message:"Post IDs do not exist"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}