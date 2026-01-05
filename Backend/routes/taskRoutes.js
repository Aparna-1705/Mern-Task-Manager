const express = require('express');
const Task = require('../models/Task');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// Get Tasks
router.get('/', protect, async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
});

// Add Task
router.post('/', protect, async (req, res) => {
  const task = await Task.create({
    user: req.user,
    title: req.body.title
  });
  res.json(task);
});

// Update Task
router.put('/:id', protect, async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
});

// Delete Task
router.delete('/:id', protect, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task removed' });
});

module.exports = router;
