import express from 'express';
import { addPermissionValidator, addUpdateRouterPermissionValidator, deletePermissionValidator, getRouterPermissionsValidator, storeRoleValidator, updatePermissionValidator } from '../helper/validator.js';
import { checkAuthentication } from '../middlewares/authMiddleware.js';
import { addPermissionController, deletePermissionController, getPermissionsController, updatePermissionController } from '../controllers/admin/permissionController.js';
import { adminRoleMiddleware } from '../middlewares/adminRoleMiddleware.js';
import { getRolesController, storeRoleController } from '../controllers/role/roleController.js';
import { addUpdateRouterPermissionController, getRouterPermissionsController, getRouterController } from '../controllers/admin/routerController.js';

const adminRoute = express.Router();

// Permission Routes
adminRoute.post('/add-permission', checkAuthentication, adminRoleMiddleware, addPermissionValidator, addPermissionController);
adminRoute.get('/get-permissions', checkAuthentication, adminRoleMiddleware, getPermissionsController);
adminRoute.delete('/delete-permission', checkAuthentication, adminRoleMiddleware, deletePermissionValidator, deletePermissionController);
adminRoute.post('/update-permission', checkAuthentication, adminRoleMiddleware, updatePermissionValidator, updatePermissionController);

//Role Routes
adminRoute.post('/store-role', checkAuthentication, adminRoleMiddleware, storeRoleValidator, storeRoleController);
adminRoute.get('/get-roles', checkAuthentication, adminRoleMiddleware, getRolesController);
// adminRoute.get('/get-routes', checkAuthentication, adminRoleMiddleware, getRouterController);

//Router Permissions
adminRoute.post('/add-update-router-permission', checkAuthentication, adminRoleMiddleware, addUpdateRouterPermissionValidator, addUpdateRouterPermissionController);
adminRoute.post('/get-router-permissions', checkAuthentication, adminRoleMiddleware, getRouterPermissionsValidator, getRouterPermissionsController);

export default adminRoute;