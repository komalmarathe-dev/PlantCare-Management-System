const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    wateringFrequency: {
        type: String,
        required: true
    },

    sunlight: {
        type: String,
        required: true
    },

    lastWatered: {
        type: String
    },

    description: {
        type: String
    },

    image: {
        type: String
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

module.exports = mongoose.model("Plant", plantSchema);