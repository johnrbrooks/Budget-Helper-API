const { Schema } = require("mongoose");

const userSchema = new Schema(
    {
        username: { type: String, required: true, unique: true, maxLength: 15 },
        password: { type: String, required: true },
        firstName: { type: String, required: true, maxLength: 15 },
        lastName: { type: String, required: true, maxLength: 15 },

        budgets: [{ type: Schema.Types.ObjectId, ref: "budget" }],

        uiPreferences: {
            colorMode: {
                type: String,
                enum: ["light", "dark", "system"],
            },
        },

        role: { type: String, enum: ["user", "admin"], default: "user" },
    },
    { timestamps: true }
);

module.exports = userSchema;
