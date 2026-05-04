import React from "react";
import { NavLink } from "react-router-dom";

export default function AppHeader() {
  return (
    <header className="app-header">
      <div>
        <h1>Task Management Dashboard</h1>
        <p>Track your work with a lightweight and focused workflow.</p>
      </div>
      <nav className="view-nav" aria-label="Task views">
        <NavLink to="/tasks" end className="view-link">
          All Tasks
        </NavLink>
        <NavLink to="/completed" className="view-link">
          Completed Tasks
        </NavLink>
      </nav>
    </header>
  );
}
