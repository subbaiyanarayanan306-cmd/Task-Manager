
import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/TaskServices";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const isCompleted = (task) =>
    task.status?.toLowerCase() === "completed" ||
    task.completed === true;

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Unable to load tasks. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      if (newTask) {
        setTasks((prev) => [...prev, newTask]);
      }
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to create task.");
    }
  };

  const handleUpdateTask = async (id, data) => {
    try {
      const updatedTask = await updateTask(id, data);

      setTasks((prev) =>
        prev.map((task) => task._id === id ? updatedTask : task)
      );
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to update task.");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to delete task.");
    }
  };

  const completedTasks = tasks.filter(isCompleted).length;
  const pendingTasks = tasks.length - completedTasks;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      (task.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && isCompleted(task)) ||
      (filter === "pending" && !isCompleted(task));

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-layout">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✓</span>
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <div className="nav-item active">
          <span>▦</span> Dashboard
        </div>

        <div className="nav-item">
          <span>☑</span> My Tasks
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">S</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="welcome-text">WORKSPACE / OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>
            <span>Workspace active</span>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <p>YOUR PRODUCTIVITY SPACE</p>
            <h2>Make today count! 🚀</h2>
            <span>Organize your work and get things done.</span>
          </div>
          <div className="banner-decoration">✦</div>
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">▦</div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
            <small>All your tasks</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
            <small>Successfully finished</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
            <small>Waiting for completion</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">%</div>
            <p>Progress</p>
            <h2>
              {tasks.length
                ? Math.round((completedTasks / tasks.length) * 100)
                : 0}%
            </h2>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${tasks.length
                    ? (completedTasks / tasks.length) * 100
                    : 0}%`
                }}
              ></div>
            </div>
          </div>

        </section>

        <section className="workspace-grid">

          <div className="panel task-panel">
            <div className="section-heading">
              <div>
                <h2>My Tasks</h2>
                <p>Manage and track your daily activities.</p>
              </div>
              <span className="task-count">{filteredTasks.length} tasks</span>
            </div>

            <div className="task-toolbar">
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
              <p className="loading-text">Loading your tasks...</p>
            ) : (
              <TaskList
                tasks={filteredTasks}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            )}
          </div>

          <div className="panel form-panel">
            <div className="section-heading">
              <div>
                <h2>Create a Task</h2>
                <p>Add something to your list.</p>
              </div>
              <span className="create-icon">+</span>
            </div>

            <TaskForm onAddTask={handleAddTask} />
          </div>

        </section>

        <footer className="footer">
          TaskFlow · Stay organized. Stay productive.
        </footer>

      </main>
    </div>
  );
}

export default App;
