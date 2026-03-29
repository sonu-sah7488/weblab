import React, { useState } from "react";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]); // store all todos
  const [newTodo, setNewTodo] = useState(""); // input state

  // Add a new todo
  const handleAdd = () => {
    if (newTodo.trim() === "") return;
    setTodos([
      ...todos,
      { id: Date.now(), text: newTodo, completed: false, isEditing: false },
    ]);
    setNewTodo("");
  };

  // Delete a todo
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle complete
  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Edit todo text
  const handleEdit = (id, text, toggleEdit = false) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? toggleEdit
            ? { ...todo, isEditing: !todo.isEditing }
            : { ...todo, text }
          : todo
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>LAB4 - Todo CRUD App</h1>
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleAdd}>Add Todo</button>

      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default App;
