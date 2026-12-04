const allowed = ['low', 'medium', 'high'];

function validateTask(req, res, next) {
  let title = req.body.title;
  let description = req.body.description;
  let priority = req.body.priority;

  if (title == null || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ message: 'title is required' });
  }

  if (description == null) {
    description = '';
  }

  if (typeof description !== 'string') {
    return res.status(400).json({ message: 'description should be text' });
  }

  if (priority == null || priority === '') {
    priority = 'medium';
  }

  if (typeof priority !== 'string' || allowed.indexOf(priority) === -1) {
    return res.status(400).json({ message: 'priority must be low, medium or high' });
  }

  req.body.title = title.trim();
  req.body.description = description.trim();
  req.body.priority = priority;
  next();
}

module.exports = validateTask;
