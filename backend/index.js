import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import dbConnect from './config/db.js';
import authRoute from './routes/authRoute.js';
import adminRoute from './routes/adminRoute.js';
import commonRoute from './routes/commonRoute.js';
import { checkAuthentication } from './middlewares/authMiddleware.js';
import { adminRoleMiddleware } from './middlewares/adminRoleMiddleware.js';
import { getRouterController } from './controllers/admin/routerController.js';
const app = express();

dbConnect();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Testing API
app.get("/", (req, res)=>{
    res.status(200).json({message:" API is running successfully"});
});

app.use("/api/auth", authRoute);
app.use("/api/common", commonRoute);
app.use("/api/admin", adminRoute);

// app.get('/api/admin/get-routes', checkAuthentication, adminRoleMiddleware, getRouterController);
app.get(
  '/api/admin/get-routes',
  (req, res, next) => getRouterController(req, res, next, app)
);

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});