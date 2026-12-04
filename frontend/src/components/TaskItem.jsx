function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const dateText = new Date(task.createdAt).toLocaleString();

  return (
    <div className={'task-card ' + task.priority + (task.completed ? ' done' : '')}>
      <div className="task-top">
        <span className={'badge ' + task.priority}>{task.priority}</span>
        <span className="date">{dateText}</span>
      </div>

      <h3 className="title">{task.title}</h3>
      <p className="desc">{task.description ? task.description : 'no description'}</p>

      <div className="actions">
        <button className="btn small" type="button" onClick={() => onToggle(task.id)}>
          {task.completed ? 'mark pending' : 'mark done'}
        </button>
        <button className="btn small gray" type="button" onClick={() => onEdit(task)}>
          edit
        </button>
        <button className="btn small danger" type="button" onClick={() => onDelete(task.id)}>
          delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
