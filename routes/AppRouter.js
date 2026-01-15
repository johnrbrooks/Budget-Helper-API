const express = require("express");
const Router = express.Router();

const AuthRouter = require("./authRouter");
const UserRouter = require("./userRouter");

Router.use("/auth", AuthRouter);
Router.use("/users", UserRouter);

module.exports = Router;
