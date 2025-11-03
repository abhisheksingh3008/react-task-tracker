// src/components/AddTask.jsx

import React, { useState } from "react";

export default function AddTask({ onAdd }){
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onAdd(title);
    setTitle("");
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        type="text"
        placeholder="Add new task..."
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
