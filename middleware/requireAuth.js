const jwt = require("jsonwebtoken");
const { User } = require("../models");

const JWT_KEY = process.env.JWT_KEY;

async function requireAuth(req, res, next) {
    try {
        req.cookies?.token;

        if (!token) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        const decoded = jwt.verify(token, JWT_KEY);
        const userId = decoded.userId;

        if (!userId) {
            return res.status(401).json({ error: "Invalid token." });
        }

        const user = await User.findById(userId).select(
            "_id",
            "username",
            "role"
        );

        if (!user) {
            return res.status(401).json({ error: "User not found." });
        }

        req.user = {
            id: user._id.toString(),
            _id: user._id.toString(),
            username: user.username,
            role: user.role,
        };

        return next();
    } catch (error) {
        console.error("[auth] verification error: ", err.message);
        if (err.name === "TokenExpiredError") {
            return res
                .status(401)
                .json({ error: "Session expired. Please log in again." });
        }
        return res
            .status(401)
            .json({ message: "Invalid token. Please log in again." });
    }
}

module.exports = {
    requireAuth,
};
