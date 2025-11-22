import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState("todo"); // "todo" or "completed"
  const [search, setSearch] = useState("");

  // Create Task
  const addTask = () => {
    if (!taskInput.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: taskInput.trim(), completed: false },
    ]);
    setTaskInput("");
  };

  // Update Task
  const updateTask = (id) => {
    const newText = prompt("Update task:");
    if (newText !== null && newText.trim() !== "") {
      setTasks(
        tasks.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
      );
    }
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Filtered and searched tasks
  const displayedTasks = tasks.filter(
    (t) =>
      ((filter === "todo" && !t.completed) ||
        (filter === "completed" && t.completed)) &&
      t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>To-Do App</h1>

      <input
        type="text"
        placeholder="Enter task..."
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setFilter("todo")}>To Do</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <ul>
        {displayedTasks.map((task) => (
          <li key={task.id}>
            <span
              onClick={() => toggleComplete(task.id)}
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              {task.text}
            </span>
            <button onClick={() => updateTask(task.id)}>Update</button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
