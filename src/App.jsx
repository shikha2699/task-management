import React, { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SummaryCards from "./components/SummaryCards";
import TaskFormModal from "./components/TaskFormModal";
import TaskToolbar from "./components/TaskToolbar";
import { TaskProvider } from "./context/TaskContext";
import AllTasksPage from "./pages/AllTasksPage";
import CompletedTasksPage from "./pages/CompletedTasksPage";
import AppHeader from "./ui/AppHeader";

function DashboardContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingTask(null);
    setIsModalOpen(false);
  };

  return (
    <div className="app-shell">
      <AppHeader />

      <SummaryCards />
      <TaskToolbar onCreateClick={openCreateModal} />

      <Routes>
        <Route
          path="/tasks"
          element={
            <AllTasksPage 
              onCreateClick={openCreateModal} 
              onEditClick={openEditModal} 
            />}
        />
        <Route
          path="/completed"
          element={
            <CompletedTasksPage
              onCreateClick={openCreateModal}
              onEditClick={openEditModal}
            />
          }
        />
        <Route path="*" element={<Navigate to="/tasks" replace />} />
      </Routes>

      <TaskFormModal isOpen={isModalOpen} onClose={closeModal} editingTask={editingTask} />
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <DashboardContent />
    </TaskProvider>
  );
}
