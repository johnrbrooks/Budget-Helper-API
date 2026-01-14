const express = require("express");
const Router = express.Router();

const AuthRouter = require("./authRouter");

Router.use("/auth", AuthRouter);

module.exports = Router;
