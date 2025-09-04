import { useState } from "react";
import "./TodoList.css";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const [todos, setTodos] = useState([
    { task: "sample-task", id: uuidv4(), completed: false },
  ]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTodos((prevTodos) => [
      ...prevTodos,
      { task: newTask, id: uuidv4(), completed: false },
    ]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  const completeAll = () => {
    setTodos((prevTodos) => prevTodos.map((todo) => ({ ...todo, completed: true })));
  };

  const undoAll = () => {
    setTodos((prevTodos) => prevTodos.map((todo) => ({ ...todo, completed: false })));
  };

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="todo-app">
      {/* Input & Add */}
      <div className="todo-container">
        <input
          type="text"
          placeholder="Add a task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <hr />
      <h4>Tasks Todo</h4>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {/* Bulk Update Buttons */}
      <div className="bulk-buttons">
        <button onClick={completeAll}>Complete All</button>
        <button onClick={undoAll}>Undo All</button>
      </div>

      {/* Clear Completed */}
      {todos.some((todo) => todo.completed) && (
        <button className="clear-btn" onClick={clearCompleted}>
          Clear Completed
        </button>
      )}

      {/* Task List */}
      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <span className={todo.completed ? "completed" : ""}>
              {todo.task}
            </span>
            <div className="actions">
              <button onClick={() => toggleComplete(todo.id)}>
                {todo.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => deleteTask(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}