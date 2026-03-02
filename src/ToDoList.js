import { useState } from "react";
import "./todolist.css";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [dragIndex, setDragIndex] = useState(null);

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleTask = (index) => {
    const updated = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };


  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };


  const handleDragStart = (index) => {
    setDragIndex(index);
  };

 
  const handleDragOver = (e) => {
    e.preventDefault();
  };

 
  const handleDrop = (dropIndex) => {
    const updated = [...tasks];
    const draggedItem = updated[dragIndex];

    updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, draggedItem);

    setTasks(updated);
  };

  return (
    <div className="container">
      <h1>To Do List</h1>

      <div className="card">
        <div className="input-area">
          <input
            type="text"
            placeholder="enter your task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li
              key={index}
              className={task.completed ? "done" : ""}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(index)}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(index)}
              />

              <span>{task.text}</span>

              <div className="actions">
                <button onClick={() => deleteTask(index)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoList;