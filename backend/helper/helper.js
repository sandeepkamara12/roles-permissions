import mongoose from 'mongoose';
import Users from '../models/userModel.js';
import RouterPermission from '../models/routerPermissionModel.js';

export const getUserPermission = async(user_id) => {
    try {
         const user = await Users.aggregate(
            [{
                $match: {
                    _id:new mongoose.Types.ObjectId(user_id)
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
                    // name: 1,
                    // email: 1,
                    // mobile: 1,
                    // is_verified: 1,
                    // image: 1,
                    // image_public_id: 1,
                    // provider: 1,
                    _id: 1,
                    role: 1,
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

            return user[0];
    } catch (error) {
        console.log(error.message);
    }
}   

export const getRouterPermissions = async(router_endpoint, role) => {
try {
    const routerPermissions = await RouterPermission.findOne({
        router_endpoint,role
    }).populate("permission_id");
    return routerPermissions;
} catch (error) {
    console.log(error.message);    
    return null;
}
}