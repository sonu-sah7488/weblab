import React from "react";

// Child component for a single todo item
function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  return (
    <div style={{ marginBottom: "8px" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)} // toggle complete
      />
      {todo.isEditing ? (
        <input
          type="text"
          value={todo.text}
          onChange={(e) => onEdit(todo.id, e.target.value)} // edit todo
        />
      ) : (
        <span style={{ textDecoration: todo.completed ? "line-through" : "" }}>
          {todo.text}
        </span>
      )}
      <button onClick={() => onDelete(todo.id)}>Delete</button>
      <button onClick={() => onEdit(todo.id, todo.text, true)}>
        {todo.isEditing ? "Save" : "Edit"}
      </button>
    </div>
  );
}

export default TodoItem;