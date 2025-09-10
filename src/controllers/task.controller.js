const express=require ("express")
const Task=require("../models/task.model")
const User=require("../models/user.model")


const createTask= async(req,res)=>{
    
     const { title, description, status, priority, dueDate } = req.body;
        if(title === "" || description === "" || status === "" || priority === "" || dueDate === ""){
            return res.status(400).json({msg:"All fields are required"})
        }

    try{
        const task= await Task.create({
            title,
            description,
            status,
            priority,
            dueDate,
            user: req.user.userId
        })
        res.status(201).json(task)
    }
    catch(err){
        res.status(500).json({ message: 'Server error' });
    }

}


const getTasks=async(req,res)=>{

    try{
        const tasks= await Task.find({ user: req.user.userId })
        res.json(tasks)
    }
    catch(err){
        res.status(500).json({ message: 'Server error' });
    }
}

const getallTasks= async(req,res)=>{

    try{
            const tasks = await Task.find().populate("user", "name email role");
             res.json(tasks);

    }
    catch(err){
        res.status(500).json({ message: 'Server error' });
    }
}



const updateTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // Find the task first
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    // Check permissions → allow if user owns it OR admin
    console.log("Task user:", task.user.toString());
    console.log("Request user ID:", req.user.userId);
    console.log("Request user role:", req.user.role);
    
    if (task.user.toString() !== req.user.userId && req.user.role !== "admin") {
      return res.status(403).json({ msg: "Not authorized to update this task" });
    }

    // Update fields
    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;
    if (priority) task.priority = priority;
    if (dueDate) task.dueDate = dueDate;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    // Check permissions → allow if user owns it OR admin
    console.log("Delete - Task user:", task.user.toString());
    console.log("Delete - Request user ID:", req.user.userId);
    console.log("Delete - Request user role:", req.user.role);
    
    if (task.user.toString() !== req.user.userId && req.user.role !== "admin") {
      return res.status(403).json({ msg: "Not authorized to delete this task" });
    }

    await task.deleteOne();
    res.json({ msg: "Task deleted successfully" });
  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports={createTask,getTasks,updateTask,deleteTask,getallTasks}





