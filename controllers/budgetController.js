const { Budget } = require("../models");
const { Category } = require("../models");
const { User } = require("../models");
const { Entry } = require("../models");
const {
    assertAdmin,
    assertSelfOrAdmin,
    isAdmin,
} = require("../middleware/assertSelfOrAdmin");

async function createBudget(req, res) {
    try {
        const { name, ownerId, sharedUserIds, categories } = req.body;

        if (!name || !ownerId) {
            return res.status(400).json({
                error: "Budget name and ownerId are required.",
            });
        }

        const newBudget = await Budget.create({
            name,
            ownerId,
            sharedUserIds: sharedUserIds || [],
            categories: categories || [],
        });

        if (!newBudget) {
            return res.status(500).json({ error: "Failed to create budget." });
        }

        res.status(201).json(newBudget);
    } catch (error) {
        console.error("Error creating budget:", error);
        res.status(500).json({
            error: "An error occurred while creating the budget.",
        });
    }
}

async function getBudgetById(req, res) {
    try {
        const budgetId = req.params.id;

        const budget = await Budget.findById({ _id: budgetId });

        if (!budget) {
            return res.status(404).json({ error: "Budget not found." });
        }

        res.status(200).json(budget);
    } catch (error) {
        console.error("Error retrieving budget:", error);
        res.status(500).json({
            error: "An error occurred while retrieving the budget.",
        });
    }
}

module.exports = {
    createBudget,
    getBudgetById,
};
