import { validationResult } from 'express-validator';
import RouterPermission from '../../models/routerPermissionModel.js';

export const getRouterController = (req, res, next, app) => {
  try {
    const routes = [];

    function traverse(stack, prefix = "") {
      stack.forEach(layer => {
        // Direct route
        if (layer.route) {
          const fullPath = (prefix + layer.route.path).replace(/\/\//g, "/");
          const methods = Object.keys(layer.route.methods);

          // Only include /api/common
          if (fullPath.startsWith("/api/common")) {
            routes.push({ path: fullPath, methods });
          }
        }

        // Nested router
        else if (layer.handle && layer.handle.stack) {
          // Use layer.regexp to detect prefix if available
          let layerPrefix = "";
          if (layer.regexp && layer.regexp.source) {
            // Extract string path from regexp
            const match = layer.regexp.source
              .replace(/\\\//g, "/")
              .match(/^[\^]*(\/api\/common)/);
            if (match) layerPrefix = match[1];
          }

          traverse(layer.handle.stack, prefix + layerPrefix);
        }
      });
    }

    traverse(app._router.stack);

    return res.status(200).json({ success: true, routes });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const addUpdateRouterPermissionController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }

        const { router_endpoint, role, permissions, permission_id } = req.body;

        const newRouterPermission = await RouterPermission.findOneAndUpdate(
            {router_endpoint, role},
            {router_endpoint, role, permissions, permission_id},
            {upsert:true, new:true, setDefaultsOnInsert:true}
        );

        return res.status(200).json({ success: true, message: "Add/Updated Router Permissions", routerPermission:newRouterPermission });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
export const getRouterPermissionsController = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res
                .status(400)
                .json({ errors: errors.array().map((err) => err.msg) });
        }

        const { router_endpoint } = req.body;

        const getRouterPermissions = await RouterPermission.find({router_endpoint}).populate('permission_id');
        

        return res.status(200).json({ success: true, message: "Router Permissions Fetched!", routerPermissions:getRouterPermissions });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
