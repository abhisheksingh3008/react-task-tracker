// src/components/TaskList.jsx

import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onEdit }){
  if(tasks.length === 0) return <div className="small" style={{padding:"12px 0"}}>No tasks — add your first one!</div>;

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={()=>onToggle(task.id)}
          onDelete={()=>onDelete(task.id)}
          onEdit={(newTitle)=>onEdit(task.id, newTitle)}
        />
      ))}
    </div>
  );
}
