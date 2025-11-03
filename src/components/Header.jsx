// src/components/Header.jsx

import React from "react";

export default function Header(){
  return (
    <div className="header">
      <div>
        <div className="title">📝 My Task Tracker</div>
        <div className="small">Simple tasks, built with React</div>
      </div>
      <div className="small">LocalStorage • No backend</div>
    </div>
  );
}
