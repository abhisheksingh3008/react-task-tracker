// src/components/TaskItem.jsx

import React, { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }){
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.title);

  const save = () => {
    const trimmed = text.trim();
    if(trimmed) {
      onEdit(trimmed);
      setIsEditing(false);
    }
  };

  return (
    <div className="task-item">
      <input type="checkbox" checked={task.completed} onChange={onToggle} />
      <div className={`text ${task.completed ? "done" : ""}`}>
        {isEditing ? (
          <input
            className="edit-input"
            value={text}
            onChange={(e)=>setText(e.target.value)}
            onKeyDown={(e)=>{ if(e.key === "Enter") save(); if(e.key==="Escape") { setIsEditing(false); setText(task.title); } }}
            autoFocus
          />
        ) : (
          <div>{task.title}</div>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="icon-btn" onClick={save}>Save</button>
            <button className="icon-btn" onClick={() => { setIsEditing(false); setText(task.title); }}>Cancel</button>
          </>
        ) : (
          <>
            <button className="icon-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="icon-btn" onClick={onDelete}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}

