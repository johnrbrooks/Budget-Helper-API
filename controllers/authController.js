const { User } = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_KEY = process.env.JWT_KEY;

async function loginUser(req, res) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res
                .status(400)
                .json({ message: "Request is missing data." });
        }

        const normalizedUsername = username.toLowerCase();

        const existingUser = await User.findOne({
            username: normalizedUsername,
        });
        if (!existingUser) {
            return res.status(400).json({ message: "Invalid credentials." });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            existingUser.password
        );
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid credentials." });
        }

        const token = jwt.sign({ userId: existingUser._id }, JWT_KEY, {
            expiresIn: "7d", // 7 days
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            firstName: existingUser.firstName,
            userId: existingUser._id,
            budgets: existingUser.budgets,
            uiPreferences: existingUser.uiPreferences,
        });
    } catch (error) {
        console.error("There was an error logging in the user ", error);
        return res
            .status(500)
            .json({ message: "There was a server side error logging in." });
    }
}

async function registerUser(req, res) {
    try {
        const { username, password, firstName, lastName } = req.body;

        if (!username || !password || !firstName || !lastName) {
            return res
                .status(400)
                .json({ message: "Request is missing data." });
        }

        const normalizedUsername = username.toLowerCase();

        const existingUser = await User.findOne({
            username: normalizedUsername,
        });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists." });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            username: normalizedUsername,
            password: hashedPassword,
            firstName: firstName,
            lastName: lastName,
        });

        if (!newUser) {
            return res.status(400).json({ message: "User creation failed." });
        }

        const token = jwt.sign({ userId: newUser._id }, JWT_KEY, {
            expiresIn: "7d", // 7 days
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(201).json({
            firstName: newUser.firstName,
            userId: newUser._id,
            budgets: newUser.budgets,
            uiPreferences: newUser.uiPreferences,
        });
    } catch (error) {
        console.error("There was an error registering the user ", error);
        return res.status(500).json({
            message: "There was a server side error creating the user.",
        });
    }
}

module.exports = {
    loginUser,
    registerUser,
};
