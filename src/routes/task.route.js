const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getallTasks,
} = require("../controllers/task.controller");
const { verifytoken, authorize } = require("../middlewares/auth");

router.post("/", verifytoken, createTask);
router.get("/all", verifytoken, authorize("admin"), getallTasks);
router.get("/", verifytoken, getTasks);
router.put("/:id", verifytoken, authorize("user"), updateTask);
router.delete("/:id", verifytoken, authorize("user"), deleteTask);

module.exports = router;
