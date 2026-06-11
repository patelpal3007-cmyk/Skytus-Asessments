import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React JS", completed: true },
    { id: 2, text: "Build a Todo App", completed: false },
    { id: 3, text: "Go to Gym", completed: false },
    { id: 4, text: "Read a Book", completed: true },
  ]);

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() === "") {
      alert("Task cannot be empty");
      return;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    );

    setEditId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app">
      <div className="todo-card">
        <h1>📋 Todo App</h1>

        <div className="input-area">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />

          <button onClick={addTodo}>Add</button>
        </div>

        <div className="todo-list">
          {todos.map((todo) => (
            <div className="todo-item" key={todo.id}>
              <button
                className={todo.completed ? "check active" : "check"}
                onClick={() => toggleComplete(todo.id)}
              >
                {todo.completed ? "✓" : ""}
              </button>

              {editId === todo.id ? (
                <input
                  className="task-edit-input"
                  type="text"
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(todo.id);
                    if (e.key === "Escape") cancelEdit();
                  }}
                />
              ) : (
                <span className={todo.completed ? "todo-text done" : "todo-text"}>
                  {todo.text}
                </span>
              )}

              <div className="actions">
                {editId === todo.id ? (
                  <>
                    <button className="edit-btn" onClick={() => saveEdit(todo.id)}>
                      Save
                    </button>

                    <button className="cancel-btn" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button className="edit-btn" onClick={() => startEdit(todo)}>
                    Edit
                  </button>
                )}

                <button className="bin-btn" onClick={() => deleteTodo(todo.id)}>
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="summary">
          Total Tasks: <b>{todos.length}</b>
          <span>|</span>
          Completed: <b>{completedCount}</b>
        </p>
      </div>
    </div>
  );
}

export default App;