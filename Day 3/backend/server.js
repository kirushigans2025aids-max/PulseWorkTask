
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Complete Java Assignment",
    category: "Study",
    priority: "High",
    completed: false
  },
  {
    id: 2,
    title: "Prepare Dashboard Project",
    category: "Project",
    priority: "Medium",
    completed: true
  },
  {
    id: 3,
    title: "Revise JavaScript",
    category: "Study",
    priority: "Low",
    completed: false
  }
];

// Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Add a new task
app.post("/api/tasks", (req, res) => {
  const { title, category, priority } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    category: category || "Study",
    priority: priority || "Medium",
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Complete or undo a task
app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find(item => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.completed = !task.completed;
  res.json(task);
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter(item => item.id !== Number(req.params.id));
  res.json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
