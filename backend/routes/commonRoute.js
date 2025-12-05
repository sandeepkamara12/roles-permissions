import express from 'express';
import { addCategoryValidator, addPostValidator, countPostLikeValidator, createUserValidator, deleteCategoryValidator, deletePostValidator, deleteUserValidator, unLikePostValidator, updateCategoryValidator, updatePostValidator, updateUserValidator } from '../helper/validator.js';
import { checkAuthentication } from '../middlewares/authMiddleware.js';
import { addCategoryController, deleteCategoryController, getCategoriesController, updateCategoryController } from '../controllers/category/categoryController.js';
import { addPostController, countPostLikeController, deletePostController, getPostsController, likePostController, unlikePostController, updatePostController } from '../controllers/post/postController.js';
import { createUserController, deleteUserController, getUsersController, updateUserController } from '../controllers/user/userController.js';
import { uploadSingleImage } from '../middlewares/uploadMiddleware.js';
import { checkRoleForRoutePermission } from '../middlewares/checkRole.js';

const commonRoute = express.Router();

// Category Routes
commonRoute.post('/add-category', checkAuthentication, checkRoleForRoutePermission, addCategoryValidator, addCategoryController);
commonRoute.get('/get-categories', checkAuthentication, checkRoleForRoutePermission, getCategoriesController);
commonRoute.delete('/delete-category', checkAuthentication, checkRoleForRoutePermission, deleteCategoryValidator, deleteCategoryController);
commonRoute.post('/update-category', checkAuthentication, checkRoleForRoutePermission, updateCategoryValidator, updateCategoryController);

// Posts Routes
commonRoute.post('/add-post', checkAuthentication, checkRoleForRoutePermission,  addPostValidator, addPostController);
commonRoute.get('/get-posts', checkAuthentication, checkRoleForRoutePermission, getPostsController);
commonRoute.delete('/delete-post', checkAuthentication, checkRoleForRoutePermission, deletePostValidator, deletePostController);
commonRoute.post('/update-post', checkAuthentication, checkRoleForRoutePermission, updatePostValidator, updatePostController);
commonRoute.post('/like-post', checkAuthentication, checkRoleForRoutePermission, unLikePostValidator, likePostController);
commonRoute.post('/unlike-post', checkAuthentication, checkRoleForRoutePermission, unLikePostValidator, unlikePostController);
commonRoute.post('/count-post-like', checkAuthentication, checkRoleForRoutePermission, countPostLikeValidator, countPostLikeController);

//User Routes
commonRoute.post('/create-user', checkAuthentication, checkRoleForRoutePermission, uploadSingleImage("image"), createUserValidator, createUserController);
commonRoute.get('/get-users', checkAuthentication, checkRoleForRoutePermission, getUsersController);
commonRoute.post('/update-user', checkAuthentication, checkRoleForRoutePermission, updateUserValidator, updateUserController);
commonRoute.delete('/delete-user', checkAuthentication, checkRoleForRoutePermission, deleteUserValidator, deleteUserController);

export default commonRoute;
