const express = require("express");
const router = express.Router();
const db = require("../db.js");

// GET all tasks
router.get("/tasks", (req, res) => {
  try {
    const tasks = db.prepare("SELECT * FROM tasks ORDER BY created_at DESC").all();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks." });
  }
});

// POST a new task
router.post("/tasks", (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required." });
  }
  try {
    const stmt = db.prepare("INSERT INTO tasks (title) VALUES (?)");
    const result = stmt.run(title.trim());
    const newTask = db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: "Failed to create task." });
  }
});

// DELETE a task
router.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  try {
    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }
    db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete task." });
  }
});

module.exports = router;