import { useState } from "react";
import TaskInput from "./components/TaskInput";
import FilterBar from "./components/FilterBar";
import TodoItem from "./components/TodoItem";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Read a book", completed: true },
  ]);
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState("light");

  function addTask(text) {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  function editTask(id, newText) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  }

  const visibleTasks = tasks.filter((t) => {
    if (filter === "pending") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <header>
          <h1>To-Do List</h1>
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </header>

        <TaskInput onAdd={addTask} />
        <FilterBar filter={filter} onFilterChange={setFilter} />

        <ul className="task-list">
          {visibleTasks.length === 0 && <p className="empty">No tasks here.</p>}
          {visibleTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onToggle={toggleTask}
              onEdit={editTask}
            />
          ))}
        </ul>

        <p className="summary">
          {tasks.filter((t) => !t.completed).length} task(s) remaining
        </p>
      </div>
    </div>
  );
}
