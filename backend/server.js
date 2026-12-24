const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const plantRoutes = require("./routes/plantRoutes");
const adminRoutes = require("./routes/adminRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/users", userRoutes);
app.use("/api/plants", plantRoutes);
console.log("adminRoutes:", typeof adminRoutes);
console.log("ADMIN ROUTES VALUE:", adminRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("Plant Care API is Running");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});