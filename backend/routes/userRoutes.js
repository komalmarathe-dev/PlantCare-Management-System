const express = require("express");
const {
  registerUser,
  loginUser,
  changePassword,
  forgotPassword,
  resetPassword,
  getAllUsers,
  deleteUser
} = require("../controllers/userController");
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/change-password", changePassword);
router.post("/forgot-password", forgotPassword);
router.put("/reset-password", resetPassword);
router.get("/all", getAllUsers);
router.delete("/:id", deleteUser);

module.exports = router;