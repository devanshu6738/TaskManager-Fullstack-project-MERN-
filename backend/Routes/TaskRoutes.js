const express = require("express");
const router = express.Router();

const {
  CreateTask,
  GetAllTasks,
  UpdateTask,
  DeleteTask,
} = require("../Controllers/TaskController");

// Create Task
router.post("/", CreateTask);

// Get All Tasks
router.get("/", GetAllTasks);

// Update Task
router.put("/:id", UpdateTask);

// Delete Task
router.delete("/:id", DeleteTask);

module.exports = router;
