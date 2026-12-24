const User = require("../models/user");
const Plant = require("../models/plant");

// Get admin dashboard statistics
const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({
    $or: [
        { role: "user" },
        { role: { $exists: false } }
    ]
});

const totalPlants = await Plant.countDocuments();

const activeAccounts = await User.countDocuments({
    $or: [
        { role: "user" },
        { role: { $exists: false } }
    ]
});
        res.status(200).json({
            totalUsers,
            totalPlants,
            activeAccounts
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching admin statistics",
            error: error.message
        });
    }
};

module.exports = {
    getAdminStats
};