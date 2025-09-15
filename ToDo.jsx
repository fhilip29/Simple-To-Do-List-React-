import React, { useState, useRef, useEffect } from "react";
import "./ToDo.css";

function ToDo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [animatedIndex, setAnimatedIndex] = useState(null);
  const inputRef = useRef(null);

  // Focus input on component mount
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  function addTask() {
    if (newTask.trim() === "") return;
    
    // Add new task with animation
    setTasks((t) => [...t, newTask]);
    setNewTask("");
    
    // Focus back on input after adding
    inputRef.current.focus();
  }

  function removeTask(index) {
    // Animate before removing
    setAnimatedIndex(index);
    
    // Remove after animation delay
    setTimeout(() => {
      setTasks((t) => t.filter((_, i) => i !== index));
      setAnimatedIndex(null);
    }, 300);
  }

  function handleTasks(e) {
    setNewTask(e.target.value);
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") {
      addTask();
    }
  }

  function moveTaskUp(index) {
    if (index === 0) return;
    
    // Animate before moving
    setAnimatedIndex(index);
    
    setTimeout(() => {
      setTasks((t) => {
        const newTasks = [...t];
        [newTasks[index - 1], newTasks[index]] = [
          newTasks[index],
          newTasks[index - 1],
        ];
        return newTasks;
      });
      setAnimatedIndex(null);
    }, 200);
  }

  function moveTaskDown(index) {
    // Animate before moving
    setAnimatedIndex(index);
    
    setTimeout(() => {
      setTasks((t) => {
        if (index === t.length - 1) return t;
        const newTasks = [...t];
        [newTasks[index], newTasks[index + 1]] = [
          newTasks[index + 1],
          newTasks[index],
        ];
        return newTasks;
      });
      setAnimatedIndex(null);
    }, 200);
  }

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>Task Manager</h1>
      </div>
      
      <div className="todo-form">
        <input
          type="text"
          className="todo-input"
          ref={inputRef}
          value={newTask}
          onChange={handleTasks}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
        />
        <button className="todo-button" onClick={addTask}>
          Add Task
        </button>
      </div>

      {tasks.length > 0 ? (
        <ul className="todo-list">
          {tasks.map((task, index) => (
            <li 
              key={index} 
              className={`todo-item ${animatedIndex === index ? 'todo-item-exit-active' : ''}`}
            >
              <span className="todo-text">{task}</span>
              <div className="todo-actions">
                <button 
                  className="todo-button-small todo-button-up" 
                  onClick={() => moveTaskUp(index)}
                  disabled={index === 0}
                >
                  ⬆️
                </button>
                <button 
                  className="todo-button-small todo-button-down" 
                  onClick={() => moveTaskDown(index)}
                  disabled={index === tasks.length - 1}
                >
                  ⬇️
                </button>
                <button 
                  className="todo-button-small todo-button-remove" 
                  onClick={() => removeTask(index)}
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="todo-empty">No tasks yet. Add a task to get started!</div>
      )}
    </div>
  );
}

export default ToDo;
