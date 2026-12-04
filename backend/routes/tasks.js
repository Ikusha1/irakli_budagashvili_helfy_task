const express = require('express');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

let tasks = [
  {
    id: 1,
    title: 'Buy groceries',
    description: 'milk, bread, eggs',
    completed: false,
    createdAt: new Date('2026-12-01T10:15:00'),
    priority: 'low',
  },
  {
    id: 2,
    title: 'Finish the assignment',
    description: 'get the carousel looping properly',
    completed: false,
    createdAt: new Date('2026-12-02T14:00:00'),
    priority: 'high',
  },
  {
    id: 3,
    title: 'Reply to emails',
    description: 'check the inbox before evening',
    completed: true,
    createdAt: new Date('2026-12-02T09:30:00'),
    priority: 'medium',
  },
  {
    id: 4,
    title: 'Go for a run',
    description: 'easy 3km around the block',
    completed: false,
    createdAt: new Date('2026-12-03T18:00:00'),
    priority: 'low',
  },
  {
    id: 5,
    title: 'Read react docs',
    description: 'hooks chapter, mostly useEffect',
    completed: false,
    createdAt: new Date('2026-12-03T20:10:00'),
    priority: 'medium',
  },
  {
    id: 6,
    title: 'Call grandma',
    description: 'she asked me to call this week',
    completed: false,
    createdAt: new Date('2026-12-04T08:45:00'),
    priority: 'high',
  },
];

let nextId = 7;

function getTask(idParam, res) {
  const id = parseInt(idParam, 10);

  if (Number.isNaN(id)) {
    res.status(400).json({ message: 'id should be a number' });
    return null;
  }

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    res.status(404).json({ message: 'task not found' });
    return null;
  }

  return task;
}

router.get('/', (req, res) => {
  res.json(tasks);
});

router.post('/', validateTask, (req, res) => {
  const task = {
    id: nextId,
    title: req.body.title,
    description: req.body.description,
    completed: false,
    createdAt: new Date(),
    priority: req.body.priority,
  };

  nextId = nextId + 1;
  tasks.push(task);
  console.log('added task', task.id);
  res.status(201).json(task);
});

router.put('/:id', validateTask, (req, res) => {
  const task = getTask(req.params.id, res);
  if (!task) return;

  task.title = req.body.title;
  task.description = req.body.description;
  task.priority = req.body.priority;

  res.json(task);
});

router.delete('/:id', (req, res) => {
  const task = getTask(req.params.id, res);
  if (!task) return;

  tasks = tasks.filter((t) => t.id !== task.id);
  res.status(204).send();
});

router.patch('/:id/toggle', (req, res) => {
  const task = getTask(req.params.id, res);
  if (!task) return;

  task.completed = !task.completed;
  res.json(task);
});

module.exports = router;
