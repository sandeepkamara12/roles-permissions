import mongoose from "mongoose";

const routerPermissionSchema = new mongoose.Schema({
    router_endpoint:{
        type: String,
        required: true,
    },
    role:{
        type:String,
        required: true,
    },
    permission_id:{
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Permissions'
    },
    permissions:{
        type:Array,
        required: true,
    }
}, { timestamps: true });

const RouterPermission = mongoose.model("RouterPermission", routerPermissionSchema);
export default RouterPermission;  