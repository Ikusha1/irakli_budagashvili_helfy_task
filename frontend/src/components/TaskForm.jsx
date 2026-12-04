import { useEffect, useState } from 'react';

function TaskForm({ editing, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setDescription(editing.description || '');
      setPriority(editing.priority || 'medium');
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
    setFormError('');
  }, [editing]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === '') {
      setFormError('please write a title');
      return;
    }

    setSaving(true);
    setFormError('');

    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        priority: priority,
      });

      if (!editing) {
        setTitle('');
        setDescription('');
        setPriority('medium');
      }
    } catch (err) {
      setFormError(err.message || 'could not save');
    }

    setSaving(false);
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit task' : 'Add a task'}</h2>

      {editing && <p className="editing-note">editing: {editing.title}</p>}

      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="what do you need to do"
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="some details (optional)"
        />
      </label>

      <label>
        Priority
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </label>

      {formError && <p className="form-error">{formError}</p>}

      <div className="form-actions">
        <button className="btn" type="submit" disabled={saving}>
          {saving ? 'saving...' : editing ? 'save changes' : 'add task'}
        </button>
        {editing && (
          <button className="btn gray" type="button" onClick={onCancel}>
            cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
