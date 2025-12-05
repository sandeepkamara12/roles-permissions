import { validationResult } from "express-validator";
import Roles from "../../models/roleModel.js";

export const storeRoleController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }
        const { role_name, value } = req.body;

        const newRole = await new Roles({role_name, value}).save();

        return res.status(200).json({ success: true, message: "Role created successfully", role:newRole });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getRolesController = async (req, res) => {
    try {
        const roles = await Roles.find({
            value:{
                $ne:1
            }
        }).select("_id role_name value");
        return res.status(200).json({
            success: true,
            message: "Roles fetched successfully",
            roles,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// export const deletePostController = async (req, res) => {
//     try {
//         const errors = validationResult(req);
//         if (!errors.isEmpty()) {
//             return res
//                 .status(400)
//                 .json({ errors: errors.array().map((err) => err.msg) });
//         }

//         const { id } = req.body;
//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({ error: 'Invalid ID format' });
//         }
//         const deletedPost = await Post.findByIdAndDelete({ _id: id });

//         if (!deletedPost) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Post does not exist",
//             });
//         }
//         return res.status(200).json({
//             success: true,
//             message: "Post deleted successfully",
//             post: deletedPost,
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message,
//         });
//     }
// };

// export const updatePostController = async (req, res) => {
//     try {
//         const errors = validationResult(req);

//         if (!errors.isEmpty()) {
//             return res
//                 .status(400)
//                 .json({ errors: errors.array().map((err) => err.msg) });
//         }
//         const { title, id, description } = req.body;

//         // Check the valid ObjectId to update the permission
//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({ error: 'Invalid ID format' });
//         }

//         //Check either permission exists or not
//         const isPostExist = await Post.findOne({ _id: id });
//         if (!isPostExist) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Post does not exist",
//             });
//         }

//         let postObject = {
//             title,
//             description
//         };

//         if (req.body.categories) {
//             postObject.categories = req.body.categories
//         }

//         const updatedPost = await Post.findByIdAndUpdate({ _id: id }, { $set:  postObject }, { new: true });

//         if (!updatedPost) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Post does not exist",
//             });
//         }

//         return res.status(200).json({ success: true, message: "Post updated successfully", post: updatedPost });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message,
//         });
//     }
// };
