const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks
} = require("../controllers/task.controller");

// Create a task
router.post("/", createTask);

// Get all tasks
router.get("/", getTasks);

module.exports = router;