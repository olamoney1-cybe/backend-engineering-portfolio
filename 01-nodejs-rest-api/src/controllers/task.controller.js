let tasks = [];
let nextId = 1;

// Create a task
const createTask = (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Task title is required"
    });
  }

  const task = {
    id: nextId++,
    title,
    description: description || "",
    completed: false
  };

  tasks.push(task);

  return res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task
  });
};

// Get all tasks
const getTasks = (req, res) => {
  return res.status(200).json({
    success: true,
    data: tasks
  });
};

module.exports = {
  createTask,
  getTasks
};