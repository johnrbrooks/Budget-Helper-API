const mongoose = require("mongoose");

const userSchema = require("./user");
const budgetSchema = require("./budget");
const categorySchema = require("./category");
const entrySchema = require("./entry");

const User = mongoose.model("User", userSchema);
const Budget = mongoose.model("Budget", budgetSchema);
const Category = mongoose.model("Category", categorySchema);
const Entry = mongoose.model("Entry", entrySchema);

module.exports = {
    User,
    Budget,
    Category,
    Entry,
};
