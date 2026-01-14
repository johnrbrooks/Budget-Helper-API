const { Schema } = require("mongoose");

const entrySchema = new Schema(
    {
        budgetId: {
            type: Schema.Types.ObjectId,
            ref: "budget",
            required: true,
        },
        categoryId: {
            type: Schema.Types.ObjectId,
            ref: "category",
            required: true,
        },
        name: { type: String, required: true },
        value: { type: Number, required: true },
        description: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = entrySchema;
