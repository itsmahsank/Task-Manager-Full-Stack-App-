
const express= require("express")
const authorized=require("../middlewares/role.authorize")
const router= express.Router();

const {createTask,getTasks,updateTask,deleteTask,getallTasks }= require("../controllers/task.controller")
const protect = require("../middlewares/auth")

router.post("/", protect, createTask)
router.get("/all", protect, authorized("admin"), getallTasks)
router.get("/", protect, getTasks)
router.put("/:id", protect, updateTask)
router.delete("/:id", protect, deleteTask)

module.exports= router;

