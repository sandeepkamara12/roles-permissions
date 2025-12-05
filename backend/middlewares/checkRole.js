import { getRouterPermissions, getUserPermission } from "../helper/helper.js";

export const checkRoleForRoutePermission = async (req, res, next) => {
    try {
        // console.log(req.user, 'user is');
        if (req.user.role !== 'admin') {
            const routerPermissions = await getRouterPermissions(req.path, req.user.role);
            const userPermissions = await getUserPermission(req.user._id);

            if (userPermissions.permissions.permissions === undefined || !routerPermissions) {
                return res.status(400).json({
                    success: false,
                    message: "You do not have permissions to access this route."
                })
            }

            const permission_name = routerPermissions.permission_id.permission_name;
            const permission_values = routerPermissions.permissions;
            const hasPermissions = userPermissions.permissions.permissions.some(permission=>{
                permission?.permission_name === permission_name && 
                permission.permission_value.some(value=>permission_values.includes(value));
            });
            if(!hasPermissions) {
                  return res.status(400).json({
                    success: false,
                    message: "You do not have permissions to access this route."
                })
            }
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}