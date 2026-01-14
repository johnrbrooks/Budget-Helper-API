require("dotenv").config();
const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("MONGO_URI is not defined in environment variables.");
    process.exit(1);
}

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log(`Connected to MongoDB: ${MONGO_URI}`);
    })
    .catch((e) => {
        console.error(`MongoDB connection error: ${e.message}`);
        process.exit(1);
    });

mongoose.set("debug", false);

mongoose.connection.on("error", (err) => {
    console.error("MongoDB Connection Error: ", err);
});

module.exports = mongoose.connection;
