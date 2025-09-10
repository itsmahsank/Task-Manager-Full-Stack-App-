const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getprofile,
} = require("../controllers/user.controller");
const { verifytoken, authorize } = require("../middlewares/auth");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", verifytoken, getprofile);

module.exports = router;
