const mongoose = require("mongoose");

function isObjectId(value) {
    return mongoose.Types.ObjectId.isValid(value);
}

function isAdmin(user) {
    return user?.role === "admin";
}

function assertAdmin(req, message = "Admin access required.") {
    if (!req.user?.id) {
        const err = new Error("Not authenticated. Please log in.");
        err.status = 401;
        throw err;
    }

    if (!isAdmin(req.user)) {
        const err = new Error(message);
        err.status = 403;
        throw err;
    }

    return true;
}

function assertSelfOrAdmin(req, targetUserId, message = "Forbidden.") {
    if (!req.user?.id) {
        const err = new Error("Not authenticated. Please log in.");
        err.status = 401;
        throw err;
    }

    if (!targetUserId || !isObjectId(targetUserId)) {
        const err = new Error("Invalid target user ID.");
        err.status = 400;
        throw err;
    }

    const requesterId = String(req.user.id);
    const targetId = String(targetUserId);

    if (requesterId === targetId) return true;
    if (isAdmin(req.user)) return true;

    const err = new Error(message);
    err.status = 403;
    throw err;
}

module.exports = {
    assertSelfOrAdmin,
    assertAdmin,
    isAdmin,
    isObjectId,
};
