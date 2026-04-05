import React, { useState } from 'react';
import '../styles/StudentList.css';

/**
 * StudentList – Table Component (Task 2 & 4)
 *
 * Displays all students in a responsive table.
 * Each row has:
 *   - ✏️ Edit button → calls onEdit(student) → pre-fills the AddStudent form
 *   - 🗑️ Delete button → calls onDelete(id, name) → removes record from DB + UI
 *
 * Props:
 *   students  – array of student objects from the backend
 *   loading   – boolean: show spinner while fetching
 *   onDelete(id, name) – callback to delete a student
 *   onEdit(student)    – callback to set edit mode in App
 */
function StudentList({ students, loading, onDelete, onEdit }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('id');
  const [sortAsc, setSortAsc] = useState(true);

  // ─── Search filter ────────────────────────────────────────────────────
  const filtered = students.filter((s) => {
    const term = searchTerm.toLowerCase();
    return (
      s.name?.toLowerCase().includes(term) ||
      s.email?.toLowerCase().includes(term) ||
      s.course?.toLowerCase().includes(term) ||
      s.department?.toLowerCase().includes(term)
    );
  });

  // ─── Sort ─────────────────────────────────────────────────────────────
  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortField] ?? '';
    const bVal = b[sortField] ?? '';
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortAsc ? cmp : -cmp;
  });

  const handleSort = (field) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(true); }
  };

  const SortIcon = ({ field }) => (
    <span className="sort-icon">
      {sortField === field ? (sortAsc ? ' ▲' : ' ▼') : ' ↕'}
    </span>
  );

  // ─── Loading state ────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="list-card">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading students from backend...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-card">
      {/* Header */}
      <div className="list-header">
        <div>
          <h2 className="list-title">📋 Student Records</h2>
          <p className="list-subtitle">
            {sorted.length} of {students.length} student{students.length !== 1 ? 's' : ''}
          </p>
        </div>
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by name, email, course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Empty state */}
      {students.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🎓</span>
          <p>No students yet. Add one using the form!</p>
        </div>
      ) : sorted.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <p>No students match your search.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('id')} className="sortable">
                  # <SortIcon field="id" />
                </th>
                <th onClick={() => handleSort('name')} className="sortable">
                  Name <SortIcon field="name" />
                </th>
                <th onClick={() => handleSort('email')} className="sortable">
                  Email <SortIcon field="email" />
                </th>
                <th onClick={() => handleSort('course')} className="sortable">
                  Course <SortIcon field="course" />
                </th>
                <th onClick={() => handleSort('department')} className="sortable">
                  Dept <SortIcon field="department" />
                </th>
                <th>Phone</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((student, idx) => (
                <tr key={student.id} className={idx % 2 === 0 ? 'row-even' : 'row-odd'}>
                  <td className="id-cell">{student.id}</td>
                  <td className="name-cell">
                    <div className="name-with-avatar">
                      <span className="avatar">
                        {student.name?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                      </span>
                      {student.name}
                    </div>
                  </td>
                  <td className="email-cell">{student.email}</td>
                  <td>{student.course}</td>
                  <td>
                    {student.department ? (
                      <span className="dept-badge">{student.department}</span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td>{student.phone || <span className="text-muted">—</span>}</td>
                  <td className="actions-cell">
                    <button
                      className="btn-edit"
                      onClick={() => onEdit(student)}
                      title="Edit student"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDelete(student.id, student.name)}
                      title="Delete student"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentList;
