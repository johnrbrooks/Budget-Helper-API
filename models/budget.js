const { Schema } = require("mongoose");

const budgetSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        ownerId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        sharedUserIds: [
            {
                type: Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        categories: [{ type: Schema.Types.ObjectId, ref: "category" }],
    },
    { timestamps: true }
);

module.exports = budgetSchema;
