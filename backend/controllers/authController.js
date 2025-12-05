import Users from "../models/userModel.js";
import bcrypt from "bcrypt";
// import cloudinary from '../helper/cloudinary.js';
import jwt from "jsonwebtoken";
import { sendMail } from "../helper/mailer.js";
import { validationResult } from "express-validator";
import Permissions from "../models/permissionModel.js";
import UserPermissions from "../models/userPermissionModel.js";
import { getUserPermission } from "../helper/helper.js";

const generateAccessToken = async (user) => {
  return jwt.sign(user, process.env.JWT_ACCESS_TOKEN_SECRET, {
    expiresIn: "24hr",
  });
};

export const registerController = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ errors: errors.array().map((err) => err.msg) });
    }

    const { name, email, mobile, password, role } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required!",
      });
    }

    let ifUserExist = await Users.findOne({ $or: [{ email }, { mobile }] });
    if (ifUserExist) {
      return res.status(400).json({
        success: false,
        message:
          ifUserExist.email === email
            ? "Email already registered!"
            : "Mobile number already registered!",
      });
    }

    // Getting image path and name from cloudinary response using uploadMiddleware
    const secureImageUrl = req.file?.path;
    const publicId = req.file?.filename;

    let hashedPassword = await bcrypt.hash(password, 10);
    try {
      let newUser = new Users({
        name,
        email,
        mobile,
        role: role || 'user',
        password: hashedPassword,
        is_verified: false,
        image: secureImageUrl,
        image_public_id: publicId,
        provider: "local",
      });
      const user = await newUser.save();

      const userObj = user.toObject();
      delete userObj.password;
      const access_token = await generateAccessToken({ user: userObj });

      //Send verification email
      const message = `<p>Hii, ${name}, Please <a href='http://localhost:${process.env.PORT}/mail-verification?id=${user?._id}'>verify</a> your email</p>`;
      await sendMail(email, "Email Verification", message);

      //Assign default permissions to user
      const defaultPermissions = await Permissions.find({ is_default: 1 });
      let permissions = []
      if (defaultPermissions?.length > 0) {
        defaultPermissions.forEach(permission => {
          permissions.push({
            "permission_name": permission?.permission_name,
            "permission_value": [0, 1, 2, 3],
          });
        })
      }

      await UserPermissions({
        user_id: userObj?._id,
        permissions: permissions
      }).save();


      return res.status(201).json({
        success: true,
        message: "User register successfully!",
        user: userObj,
        access_token,
      });
    } catch (error) {
      // await cloudinary.uploader.destroy(publicId);

      return res.status(500).json({
        success: false,
        message: "Failed to create user",
        error: error.message,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error in registering user",
      error: error.message,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isUserExist = await Users.findOne({ email });
    if (!isUserExist) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are incorrect" });
    }

    let isPasswrodMatch = await bcrypt.compare(password, isUserExist?.password);
    if (!isPasswrodMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are incorrect" });
    }

    if (!isUserExist?.is_verified) {
      return res
        .status(400)
        .json({ success: false, message: "Please verify your account!" });
    }

    const userObj = isUserExist.toObject();
    delete userObj.password;
    const access_token = await generateAccessToken({ user: userObj });

    // Get user permissions
    const permissions = await Users.aggregate(
      [{
        $match: { email: isUserExist?.email }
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


    return res
      .status(200)
      .json({
        success: true,
        message: "Login Successfully!",
        // user: userObj,
        access_token,
        user: permissions[0],
        token_type: "Bearer",
      });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const profileController = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found!" });
    }
    return res.status(200).json({ success: true, message: "Fetched current user information!", user: user });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
export const getUserPermissionsController = async (req, res) => {
  try {

    const user_id = req.user?._id;
    
    const userPermissions = await getUserPermission(user_id);
    return res.status(200).json({ success: true, message: "User Permissions!", userPermissions });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}