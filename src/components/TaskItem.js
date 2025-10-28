import React from "react";

const TaskItem = ({ task, deleteTask, toggleComplete }) => {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <span onClick={() => toggleComplete(task.id)}>{task.text}</span>
      <button onClick={() => deleteTask(task.id)}>🗑️</button>
    </div>
  );
};

export default TaskItem;
