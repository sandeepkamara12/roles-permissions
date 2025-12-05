export const adminRoleMiddleware = async (req, res, next) => {
    try {
        const user = req.user;
        if(user?.role !== 'admin') {
            return res.status(400).json({success:false, message:"You do not have access."});
        }
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid Role" });
    }
    return next();
}