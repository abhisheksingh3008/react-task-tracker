// src/App.jsx

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

const STORAGE_KEY = "task-tracker.tasks.v1";

export default function App(){
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | completed | pending

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) setTasks(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    if(!title || !title.trim()) return;
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleComplete = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? {...t, completed: !t.completed} : t));

  const deleteTask = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const editTask = (id, newTitle) =>
    setTasks(prev => prev.map(t => t.id === id ? {...t, title: newTitle} : t));

  const clearCompleted = () => setTasks(prev => prev.filter(t => !t.completed));

  const filtered = tasks.filter(t => {
    if(filter === "all") return true;
    if(filter === "completed") return t.completed;
    return !t.completed;
  });

  return (
    <div className="container">
      <div className="card">
        <Header />
        <AddTask onAdd={addTask} />
        <TaskList
          tasks={filtered}
          onToggle={toggleComplete}
          onDelete={deleteTask}
          onEdit={editTask}
        />
        <div className="footer">
          <div className="small">{tasks.length} total • {tasks.filter(t=>t.completed).length} done</div>
          <div style={{display:"flex", gap:8}}>
            <button className={`filter-btn ${filter==="all"?"active":""}`} onClick={()=>setFilter("all")}>All</button>
            <button className={`filter-btn ${filter==="pending"?"active":""}`} onClick={()=>setFilter("pending")}>Pending</button>
            <button className={`filter-btn ${filter==="completed"?"active":""}`} onClick={()=>setFilter("completed")}>Completed</button>
            <button className="filter-btn" onClick={clearCompleted}>Clear done</button>
          </div>
        </div>
      </div>
    </div>
  );
}

