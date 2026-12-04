import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask, toggleTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError('');
    } catch (err) {
      console.log(err);
      setError('could not load tasks. is the backend running on port 4000?');
    }
    setLoading(false);
  }

  async function handleSave(body) {
    if (editing) {
      const updated = await updateTask(editing.id, body);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setEditing(null);
    } else {
      const created = await createTask(body);
      setTasks((prev) => prev.concat(created));
    }
  }

  async function handleToggle(id) {
    try {
      const updated = await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    const ok = window.confirm('delete this task?');
    if (!ok) return;

    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      if (editing && editing.id === id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  let shown = tasks.slice();

  if (filter == 'completed') {
    shown = shown.filter((t) => t.completed);
  } else if (filter == 'pending') {
    shown = shown.filter((t) => t.completed == false);
  }

  if (search.trim() !== '') {
    const q = search.trim().toLowerCase();
    shown = shown.filter((t) => {
      const title = (t.title || '').toLowerCase();
      const desc = (t.description || '').toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  }

  return (
    <div className="app">
      <header>
        <h1>Task Manager</h1>
        <p className="sub">add stuff, mark it done, swipe through the list</p>
      </header>

      {error && (
        <div className="err">
          <span>{error}</span>
          <button type="button" className="btn small" onClick={load}>
            retry
          </button>
        </div>
      )}

      <TaskForm
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <div className="list-wrap">
        <TaskFilter
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
        />

        {loading ? (
          <p className="loading">loading tasks...</p>
        ) : (
          <TaskList
            tasks={shown}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={(task) => {
              setEditing(task);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
