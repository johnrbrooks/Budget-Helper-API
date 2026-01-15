const { User } = require("../models");

async function getAllUsers(req, res) {
    try {
        // insert admin role check

        const users = await User.find();

        if (!users) {
            return res.status(404).json({ message: "There are no users." });
        }

        return res.status(200).json(users);
    } catch (error) {
        console.error("There was an error retrieving the users ", error);
        return res
            .status(500)
            .json({ message: "There was an error retrieving the users." });
    }
}

module.exports = {
    getAllUsers,
};
