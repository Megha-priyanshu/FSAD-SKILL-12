import React, { useState, useEffect, useCallback } from 'react';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import studentService from './services/studentService';
import './styles/App.css';

/**
 * App.jsx – Root Component
 *
 * Manages the top-level state:
 *   - students: array of all student records from the backend
 *   - editStudent: the student currently being edited (or null)
 *   - notification: success/error message to show after operations
 *
 * Passes data and callbacks down to AddStudent and StudentList.
 */
function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);   // null = Add mode
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null); // { type, message }

  // ─── Fetch all students from the backend ──────────────────────────────
  const fetchStudents = useCallback(() => {
    setLoading(true);
    studentService
      .getAllStudents()
      .then((res) => {
        setStudents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch students:', err);
        showNotification('error', 'Failed to load students. Is the backend running?');
        setLoading(false);
      });
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // ─── Show a notification for 3 seconds ───────────────────────────────
  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3500);
  };

  // ─── ADD student ──────────────────────────────────────────────────────
  const handleAdd = (newStudent) => {
    studentService
      .addStudent(newStudent)
      .then((res) => {
        setStudents((prev) => [...prev, res.data]);  // update UI immediately
        showNotification('success', `✅ "${res.data.name}" added successfully!`);
      })
      .catch((err) => {
        const msg = err.response?.data?.error || 'Failed to add student.';
        showNotification('error', `❌ ${msg}`);
      });
  };

  // ─── UPDATE student ───────────────────────────────────────────────────
  const handleUpdate = (id, updatedData) => {
    studentService
      .updateStudent(id, updatedData)
      .then((res) => {
        setStudents((prev) =>
          prev.map((s) => (s.id === id ? res.data : s))   // replace in list
        );
        setEditStudent(null);
        showNotification('success', `✅ "${res.data.name}" updated successfully!`);
      })
      .catch((err) => {
        const msg = err.response?.data?.error || 'Failed to update student.';
        showNotification('error', `❌ ${msg}`);
      });
  };

  // ─── DELETE student ───────────────────────────────────────────────────
  const handleDelete = (id, name) => {
    if (!window.confirm(`Delete student "${name}"?`)) return;
    studentService
      .deleteStudent(id)
      .then(() => {
        setStudents((prev) => prev.filter((s) => s.id !== id)); // remove from UI
        showNotification('success', `🗑️ "${name}" deleted.`);
        if (editStudent?.id === id) setEditStudent(null);        // clear edit form
      })
      .catch((err) => {
        const msg = err.response?.data?.error || 'Failed to delete student.';
        showNotification('error', `❌ ${msg}`);
      });
  };

  // ─── Set student to edit (pre-fill form) ─────────────────────────────
  const handleEdit = (student) => {
    setEditStudent(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => setEditStudent(null);

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-icon">🎓</span>
            <div>
              <h1 className="brand-title">Student Management System</h1>
              <p className="brand-sub">Full Stack CRUD – React + Spring Boot</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-box">
              <span className="stat-num">{students.length}</span>
              <span className="stat-label">Students</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Notification Banner ── */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* ── Main Content ── */}
      <main className="app-main">
        <div className="layout">

          {/* Left Panel – Add / Edit Form */}
          <aside className="sidebar">
            <AddStudent
              onAdd={handleAdd}
              onUpdate={handleUpdate}
              editStudent={editStudent}
              onCancelEdit={handleCancelEdit}
            />
          </aside>

          {/* Right Panel – Student Table */}
          <section className="content">
            <StudentList
              students={students}
              loading={loading}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </section>

        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <p>DEPT OF CSE | 24SDCS02 – FSAD | Skill-12: Full-Stack CRUD | React + Spring Boot</p>
      </footer>
    </div>
  );
}

export default App;
