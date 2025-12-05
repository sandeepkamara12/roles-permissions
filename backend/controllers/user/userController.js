import { validationResult } from "express-validator";
import Users from '../../models/userModel.js';
import bcrypt from 'bcrypt';
import randomstring from 'randomstring';
import { sendMail } from "../../helper/mailer.js";
import mongoose from "mongoose";
import Permissions from "../../models/permissionModel.js";
import UserPermissions from "../../models/userPermissionModel.js";

export const createUserController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: errors.array()
            })
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required!",
            });
        }

        let { name, email, role, mobile, permissions } = req.body;

        let isUserExist = await Users.findOne({ $or: [{ email }, { mobile }] });
        if (isUserExist) {
            return res.status(400).json({
                success: false,
                message:
                    isUserExist.email === email
                        ? "Email already registered!"
                        : "Mobile number already registered!",
            });
        }

        if (role === "admin") {
            return res.status(400).json({
                success: false,
                message: "You can not create an admin account!"
            });
        }

        const secureImageUrl = req.file?.path;
        const publicId = req.file?.filename;

        let password = randomstring.generate(6);
        let hashedPassword = await bcrypt.hash(password, 10);

        let savedUser = await new Users({
            name, email, mobile,
            role: role || "user",
            password: hashedPassword,
            provider: "local",
            is_verified: false,
            image: secureImageUrl,
            image_public_id: publicId,
        }).save();

        if (typeof permissions === 'string') {
            permissions = JSON.parse(permissions);
        }
        if (permissions !== undefined && permissions?.length > 0) {
            let permissionsArray = [];
            await Promise.all(permissions.map(async (permission) => {
                let permissionData = await Permissions.findOne({ _id: permission?.id });
                permissionsArray.push({
                    permission_name: permissionData?.permission_name,
                    permission_value: permission?.value,
                })
            }));

            await new UserPermissions({
                user_id: savedUser?._id,
                permissions: permissionsArray
            }).save();
        }


        let updatedUser = savedUser.toObject();
        delete updatedUser.password;

        //Send verification email        
        let message = `<p>
        Hi, <b>${name}</b>,</p><p>Your account has been successfully created.</p>
        <p>Please <a href='http://localhost:${process.env.PORT}/mail-verification?id=${savedUser?._id}'>verify your email</a> before logging in.</p>
        <p>After verification, please update your password for security purposes.</p>
        <p>You can use the credentials below to access your account:</p>
        <table>
            <tr>
                <td>Name</td>
                <td>${name}</td>
            </tr>
            <tr>
                <td>Password</td>
                <td>${password}</td>
            </tr>
        </table>
        <p>Thank you!</p>`;
        await sendMail(email, "Account Created!", message);

        return res.status(200).json({
            success: true,
            message: "User created successfully!",
            user: updatedUser
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getUsersController = async (req, res) => {
    try {
        // const otherUsers = await Users.find({
        //     _id: {
        //         $ne: req.user?._id
        //     }
        // }).select("-password");

        // Get user permissions
        const permissions = await Users.aggregate(
            [{
                $match: {
                    _id: {
                        $ne: new mongoose.Types.ObjectId(req.user?._id)
                    }
                }
            },
            {
                $lookup: {
                    from: "userpermissions",
                    localField: "_id",
                    foreignField: "user_id",
                    as: "permissions"
                }
            },
            {
                $project: {
                    _id: 1,
                    name: 1,
                    email: 1,
                    mobile: 1,
                    role: 1,
                    is_verified: 1,
                    image: 1,
                    image_public_id: 1,
                    provider: 1,
                    permissions: {
                        $cond: {
                            if: { $isArray: "$permissions" },
                            then: { $arrayElemAt: ["$permissions", 0] },
                            else: null
                        }
                    }
                }
            },
            {

                $addFields: {
                    "permissions": {
                        "permissions": "$permissions.permissions"
                    }
                }

            }
            ]);

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            otherUsers: permissions,
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateUserController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: errors.array()
            })
        }

        // if (!req.file) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Image is required!",
        //     });
        // }

        const { id, name, role, permissions } = req.body;

        let isUserExist = await Users.findOne({ _id: id });
        if (!isUserExist) {
            return res.status(400).json({
                success: false,
                message: "User does not exist!"
            })
        }
        // let preventRedundant = await Users.findOne({ $or: [{ email }, { mobile }] });
        // if (preventRedundant) {
        //     return res.status(400).json({
        //         success: false,
        //         message:
        //             preventRedundant.email === email
        //                 ? "Email already registered!"
        //                 : "Mobile number already registered!",
        //     });
        // }

        if (role === "admin") {
            return res.status(400).json({
                success: false,
                message: "You can not create an admin account!"
            });
        }

        // const secureImageUrl = req.file?.path;
        // const publicId = req.file?.filename;

        // const password = randomstring.generate(6);
        // const hashedPassword = await bcrypt.hash(password, 10);

        if (typeof permissions === 'string') {
            permissions = JSON.parse(permissions);
        }

        let userObject = {
            name,
            role: role || "user",
            // password: hashedPassword,
            provider: isUserExist?.provider,
            email: isUserExist?.email,
            mobile: isUserExist?.mobile,
            is_verified: isUserExist?.is_verified,
            image: isUserExist?.image,
            image_public_id: isUserExist?.image_public_id,
        }

        const updatedUser = await Users.findByIdAndUpdate({ _id: id }, {
            $set: userObject
        }, { new: true });

        if (permissions !== undefined && permissions?.length > 0) {
            let permissionsArray = [];
            await Promise.all(permissions.map(async (permission) => {
                let permissionData = await Permissions.findOne({ _id: permission?.id });
                permissionsArray.push({
                    permission_name: permissionData?.permission_name,
                    permission_value: permission?.value,
                })
            }));

            await UserPermissions.findOneAndUpdate(
                {
                    user_id: updatedUser?._id
                },
                {
                    permissions: permissionsArray
                },
                { upsert: true, new: true, setDefaultsOnInsert: true }
            )

            // let saved = await new UserPermissions({
            //     user_id: savedUser?._id,
            //     permissions: permissionsArray
            // }).save();
            // console.log("Saved UserPermissions:", saved);
        }

        // const alteredUser = updatedUser.toObject();
        // delete alteredUser.password;

        //Send verification email
        //   const message = `<p>
        //     Hi, <b>${name}</b>, your account has created, to login your account please first verify your account and then use below credentials.</p>
        //     <table>
        //         <tr>
        //             <td>Name</td>
        //             <td>${name}</td>
        //         </tr>
        //         <tr>
        //             <td>Password</td>
        //             <td>${password}</td>
        //         </tr>
        //     </table>
        //     <p>Thank you!</p>`;
        //   await sendMail(email, "Account Created!", message);

        return res.status(200).json({
            success: true,
            message: "User updated successfully!",
            user: updatedUser
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const deleteUserController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: errors.array()
            })
        }

        const { id } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        const isUserExist = await Users.findByIdAndDelete({ _id: id });
        if (!isUserExist) {
            return res.status(400).json({
                success: false,
                message: "User does not found!"
            })
        }
        return res.status(200).json({
            success: true,
            message: "User deleted successfully!"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}