const { Schema } = require("mongoose");

const categorySchema = new Schema(
    {
        budgetId: [
            { type: Schema.Types.ObjectId, ref: "budget", required: true },
        ],
        categoryName: { type: String, maxLength: 20, required: true },
        entries: [{ type: Schema.Types.ObjectId, ref: "entry" }],
        allowedBudget: { type: Number, required: true },
        spentBudget: { type: Number, default: 0 },
    },
    { timestamps: true }
);

module.exports = categorySchema;
