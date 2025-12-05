import express from 'express';
import { getUserPermissionsController, loginController, profileController, registerController } from '../controllers/authController.js';
import { loginValidator, registerValidator } from '../helper/validator.js';
import { uploadSingleImage } from '../middlewares/uploadMiddleware.js';
import { setImageFolder } from '../middlewares/setImageFolder.js';
import { checkAuthentication } from '../middlewares/authMiddleware.js';

const authRoute = express.Router();

// Register User Route
authRoute.post('/register', setImageFolder('users'), uploadSingleImage("image"), registerValidator, registerController);
authRoute.post('/login', loginValidator, loginController);

// User Profile Route
authRoute.post("/profile", checkAuthentication, profileController);
authRoute.get("/get-user-permissions", checkAuthentication, getUserPermissionsController);
export default authRoute;