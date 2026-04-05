import React, { useState, useEffect } from 'react';
import '../styles/AddStudent.css';

/**
 * AddStudent – Form Component (Task 3 & 4b)
 *
 * Handles both ADD and UPDATE operations:
 *   - If editStudent is null  → ADD mode (POST)
 *   - If editStudent has data → EDIT mode (PUT), form pre-filled
 *
 * Props:
 *   onAdd(studentData)         – called when adding a new student
 *   onUpdate(id, studentData)  – called when updating an existing student
 *   editStudent                – student object to edit, or null
 *   onCancelEdit()             – resets back to add mode
 */
function AddStudent({ onAdd, onUpdate, editStudent, onCancelEdit }) {
  const emptyForm = {
    name: '',
    email: '',
    course: '',
    phone: '',
    department: '',
  };

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const isEditMode = editStudent !== null;

  // ─── Pre-fill form when editStudent changes ──────────────────────────
  useEffect(() => {
    if (editStudent) {
      setFormData({
        name:       editStudent.name       || '',
        email:      editStudent.email      || '',
        course:     editStudent.course     || '',
        phone:      editStudent.phone      || '',
        department: editStudent.department || '',
      });
      setErrors({});
    } else {
      setFormData(emptyForm);
      setErrors({});
    }
    // eslint-disable-next-line
  }, [editStudent]);

  // ─── Input change handler ────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // ─── Validation ──────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim())       newErrors.name   = 'Name is required.';
    if (!formData.email.trim())      newErrors.email  = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email))
                                     newErrors.email  = 'Enter a valid email.';
    if (!formData.course.trim())     newErrors.course = 'Course is required.';
    return newErrors;
  };

  // ─── Submit handler ──────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (isEditMode) {
      onUpdate(editStudent.id, formData);
    } else {
      onAdd(formData);
      setFormData(emptyForm); // clear after adding
    }
    setErrors({});
  };

  // ─── Cancel edit ─────────────────────────────────────────────────────
  const handleCancel = () => {
    setFormData(emptyForm);
    setErrors({});
    onCancelEdit();
  };

  return (
    <div className={`form-card ${isEditMode ? 'edit-mode' : ''}`}>
      <div className="form-header">
        <h2 className="form-title">
          {isEditMode ? '✏️ Edit Student' : '➕ Add Student'}
        </h2>
        <p className="form-subtitle">
          {isEditMode
            ? `Editing: ${editStudent.name}`
            : 'Fill in the details below'}
        </p>
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>

        {/* Name */}
        <div className="field-group">
          <label htmlFor="name">Full Name <span className="req">*</span></label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Arjun Sharma"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'input-error' : ''}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className="field-group">
          <label htmlFor="email">Email <span className="req">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. arjun@example.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        {/* Course */}
        <div className="field-group">
          <label htmlFor="course">Course <span className="req">*</span></label>
          <input
            id="course"
            name="course"
            type="text"
            placeholder="e.g. B.Tech CSE"
            value={formData.course}
            onChange={handleChange}
            className={errors.course ? 'input-error' : ''}
          />
          {errors.course && <span className="error-msg">{errors.course}</span>}
        </div>

        {/* Phone */}
        <div className="field-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="text"
            placeholder="e.g. +91-98765-43210"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        {/* Department */}
        <div className="field-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="CSE">Computer Science & Engineering</option>
            <option value="CS&IT">CS & Information Technology</option>
            <option value="AI&DS">Artificial Intelligence & Data Science</option>
            <option value="ECE">Electronics & Communication</option>
            <option value="MECH">Mechanical Engineering</option>
            <option value="CIVIL">Civil Engineering</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="form-actions">
          <button type="submit" className={`btn-submit ${isEditMode ? 'btn-update' : ''}`}>
            {isEditMode ? '💾 Save Changes' : '➕ Add Student'}
          </button>
          {isEditMode && (
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              ✕ Cancel
            </button>
          )}
        </div>

      </form>
    </div>
  );
}

export default AddStudent;
