const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getallTasks,
} = require("../controllers/task.controller");
const { verify, authorize } = require("../middlewares/auth");

router.post("/", verify, createTask);
router.get("/all", verify, authorize("admin"), getallTasks);
router.get("/", verify, getTasks);
router.put("/:id", verify, authorize("user"), updateTask);
router.delete("/:id", verify, authorize("user"), deleteTask);

module.exports = router;
