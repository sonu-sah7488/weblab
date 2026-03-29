import React from "react";
import TodoItem from "./Todoitem";

// Child component to list all todos
function TodoList({ todos, onToggle, onDelete, onEdit }) {
  return (
    <div>
      {todos.length === 0 && <p>No todos yet!</p>}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;