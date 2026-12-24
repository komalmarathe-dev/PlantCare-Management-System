const express = require("express");
const multer = require("multer");
const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

const {
    addPlant,
    getPlants,
    getPlant,
    updatePlant,
    deletePlant
} = require("../controllers/plantController");

router.post("/add", upload.single("image"), addPlant);

router.get("/", getPlants);

router.get("/:id", getPlant);

router.put("/:id", upload.single("image"), updatePlant);

router.delete("/:id", deletePlant);

module.exports = router;