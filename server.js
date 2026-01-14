require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");
const cookieParser = require("cookie-parser");
const Router = require("./routes/AppRouter");

const PORT = process.env.PORT;
const APP_VERSION = process.env.APP_VERSION;

const app = express();

app.use(cors());

app.use(express.json());
app.use(cookieParser());

app.use("/rest", Router);

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Starting Budget Helper API - Version ${APP_VERSION}`);
});
