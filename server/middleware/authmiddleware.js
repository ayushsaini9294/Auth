import jwt from "jsonwebtoken";

const middleware = (req, res, next) => {
    try {

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Access denied"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();


    } catch (error) {
        console.error("[auth middleware]:", error);
        return res.status(401).json({
            message: "Invalid Token"
        });
    }
};

export default middleware;