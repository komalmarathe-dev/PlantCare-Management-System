const Plant = require("../models/plant");


// ===============================
// ADD PLANT
// ===============================
const addPlant = async (req, res) => {
    try {
      const {
    name,
    category,
    wateringFrequency,
    sunlight,
    lastWatered,
    description,
    userId
} = req.body;

const image = req.file
    ? `/uploads/${req.file.filename}`
    : "";

        if (!name || !category || !wateringFrequency || !sunlight) {
            return res.status(400).json({
                message: "Please fill in all required plant fields"
            });
        }

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        const plant = new Plant({
            name,
            category,
            wateringFrequency,
            sunlight,
            lastWatered,
            description,
            image,
            user: userId
        });

        await plant.save();

        res.status(201).json({
            message: "Plant Added Successfully",
            plant
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error adding plant",
            error: error.message
        });
    }
};


// ===============================
// GET PLANTS
// ===============================
const getPlants = async (req, res) => {
    try {
        const { userId } = req.query;

        let plants;

        if (userId) {
            // Normal user: get only their plants
            plants = await Plant.find({
                user: userId
            }).populate("user", "name email");
        } else {
            // Admin: get all plants
            plants = await Plant.find()
                .populate("user", "name email");
        }

        res.status(200).json({
            message: "Plants Fetched Successfully",
            plants
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching plants",
            error: error.message
        });
    }
};


// ===============================
// GET ONE PLANT
// ===============================
const getPlant = async (req, res) => {
    try {
        const plant = await Plant.findById(req.params.id)
            .populate("user", "name email");

        if (!plant) {
            return res.status(404).json({
                message: "Plant not found"
            });
        }

        res.status(200).json({
            plant
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching plant",
            error: error.message
        });
    }
};


// ===============================
// UPDATE PLANT
// ===============================
const updatePlant = async (req, res) => {
    try {
        const {
            name,
            category,
            wateringFrequency,
            sunlight,
            lastWatered,
            description
        } = req.body;

        const updateData = {
            name,
            category,
            wateringFrequency,
            sunlight,
            lastWatered,
            description
        };

        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`;
        }

        const plant = await Plant.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate("user", "name email");

        if (!plant) {
            return res.status(404).json({
                message: "Plant not found"
            });
        }

        res.status(200).json({
            message: "Plant Updated Successfully",
            plant
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error updating plant",
            error: error.message
        });
    }
};// ===============================
// DELETE PLANT
// ===============================
const deletePlant = async (req, res) => {
    try {
        const plant = await Plant.findByIdAndDelete(
            req.params.id
        );

        if (!plant) {
            return res.status(404).json({
                message: "Plant not found"
            });
        }

        res.status(200).json({
            message: "Plant Deleted Successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error deleting plant",
            error: error.message
        });
    }
};


module.exports = {
    addPlant,
    getPlants,
    getPlant,
    updatePlant,
    deletePlant
};