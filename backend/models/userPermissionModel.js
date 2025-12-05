import mongoose from "mongoose";

const userPermissionSchema = new mongoose.Schema({
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Users',
        required: true,
    },
    permissions:[{
        permission_name:String,
        permission_value:[Number]
    }],
    // post_id:{
    //     type:mongoose.Schema.Types.ObjectId,
    //     ref:'Posts',
    //     required: true,
    // },
}, { timestamps: true });

const UserPermissions = mongoose.model("UserPermissions", userPermissionSchema);
export default UserPermissions;  