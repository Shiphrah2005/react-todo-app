import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const clearAll = () => {
    setTasks([]);
  };

  return (
    <div className="app">
      <h1>📝 To-Do List</h1>
      <div className="input-box">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet!</p>
      ) : (
        <ul>
          {tasks.map((t, index) => (
            <li key={index} className={t.completed ? "completed" : ""}>
              <span onClick={() => toggleTask(index)}>{t.text}</span>
              <button onClick={() => deleteTask(index)}>❌</button>
            </li>
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <button className="clear" onClick={clearAll}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;
