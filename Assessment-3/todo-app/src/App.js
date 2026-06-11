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

  const addOrUpdateTodo = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: task } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: task,
          completed: false,
        },
      ]);
    }

    setTask("");
  };

  const editTodo = (todo) => {
    setTask(todo.text);
    setEditId(todo.id);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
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
            onKeyDown={(e) => e.key === "Enter" && addOrUpdateTodo()}
          />
          <button onClick={addOrUpdateTodo}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <div className="todo-list">
          {todos.map((todo) => (
            <div className="todo-item" key={todo.id}>
              <button
                className={todo.completed ? "circle done" : "circle"}
                onClick={() => toggleComplete(todo.id)}
              >
                {todo.completed ? "✓" : ""}
              </button>

              <span className={todo.completed ? "task completed" : "task"}>
                {todo.text}
              </span>

              <div className="actions">
                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(todo.id)}
                >
                  {todo.completed ? "Undo" : "Complete"}
                </button>

                <button className="edit-btn" onClick={() => editTodo(todo)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="summary">
          Total Tasks: <b>{todos.length}</b> | Completed:{" "}
          <b>{completedCount}</b>
        </p>
      </div>
    </div>
  );
}

export default App;