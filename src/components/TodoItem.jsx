import { useState } from "react";

export default function TodoItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  function handleEditSubmit(e) {
    e.preventDefault();
    if (editText.trim() === "") return;
    onEdit(task.id, editText.trim());
    setIsEditing(false);
  }

  return (
    <li className={`todo-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
          <button type="submit">Save</button>
          <button
            type="button"
            onClick={() => {
              setIsEditing(false);
              setEditText(task.text);
            }}
          >
            Cancel
          </button>
        </form>
      ) : (
        <>
          <span className="task-text">{task.text}</span>
          <div className="actions">
            <button
              className="btn-edit"
              onClick={() => setIsEditing(true)}
              title="Edit"
            >
              ✏️
            </button>
            <button
              className="btn-delete"
              onClick={() => onDelete(task.id)}
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </li>
  );
}
