import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/users";
const EMPTY_FORM = { name: "", email: "", age: "" };

function getErrorMessage(error, fallback) {
  return error.response?.data?.message
    || error.response?.data?.error
    || error.message
    || fallback;
}

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const imageInputRef = useRef(null);

  const readStudents = useCallback(async () => {
    const response = await axios.get(API_URL);
    const result = response.data;
    const records = Array.isArray(result) ? result : result.data || result.users || [];
    return records.filter((student) => student.role === "student");
  }, []);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setStudents(await readStudents());
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to fetch students."));
    } finally {
      setLoading(false);
    }
  }, [readStudents]);

  useEffect(() => {
    let active = true;

    readStudents()
      .then((result) => {
        if (active) {
          setStudents(result);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(getErrorMessage(requestError, "Failed to fetch students."));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [readStudents]);

  useEffect(() => {
    if (!imagePreview.startsWith("blob:")) {
      return undefined;
    }

    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setImageFile(null);
    setImagePreview("");
    setEditingId("");
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("The image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = new FormData();
    payload.append("name", formData.name.trim());
    payload.append("email", formData.email.trim());
    payload.append("age", formData.age);
    if (!editingId) {
      payload.append("role", "student");
    }
    if (imageFile) {
      payload.append("image", imageFile);
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload);
      } else {
        await axios.post(API_URL, payload);
      }

      resetForm();
      await fetchStudents();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to save student."));
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (student) => {
    setFormData({
      name: student.name || "",
      email: student.email || "",
      age: student.age ?? "",
    });
    setImageFile(null);
    setImagePreview(student.imageUrl || "");
    setEditingId(student._id);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  let studentsContent;
  if (loading) {
    studentsContent = <p className="empty-state">Loading students...</p>;
  } else if (students.length === 0) {
    studentsContent = <p className="empty-state">No students found. Add a student to get started.</p>;
  } else {
    studentsContent = (
      <div className="user-list">
        {students.map((student) => (
          <article className="user-card" key={student._id}>
            {student.imageUrl ? (
              <img className="student-avatar" src={student.imageUrl} alt={`${student.name}'s profile`} />
            ) : (
              <div className="student-avatar avatar-placeholder" aria-hidden="true">
                {(student.name || "?").trim().charAt(0).toUpperCase()}
              </div>
            )}
            <div className="student-details">
              <h3>{student.name}</h3>
              <p>{student.email}</p>
              <p>Age {student.age}</p>
            </div>
            <div className="card-actions">
              <button className="edit-btn" type="button" onClick={() => startEditing(student)}>
                Edit
              </button>
              <button className="delete-btn" type="button" disabled title="Admin authorization is not available">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    );
  }

  let submitButtonLabel;
  if (saving) {
    submitButtonLabel = "Saving...";
  } else if (editingId) {
    submitButtonLabel = "Save Changes";
  } else {
    submitButtonLabel = "Add Student";
  }

  return (
    <main className="container">
      <header className="page-header">
        <p className="eyebrow">STUDENT DIRECTORY</p>
        <h1>User Management System</h1>
        <p className="subtitle">Add, view, and update student records.</p>
      </header>

      <section className="form-container" aria-labelledby="form-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{editingId ? "UPDATE RECORD" : "NEW RECORD"}</p>
            <h2 id="form-title">{editingId ? "Edit Student" : "Add New Student"}</h2>
          </div>
        </div>

        {error && <p className="error-message" role="alert">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              <span>Full name</span>
              <input
                type="text"
                name="name"
                placeholder="Enter the student's name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="student@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </label>

            <label>
              <span>Age</span>
              <input
                type="number"
                name="age"
                placeholder="Enter age"
                min="1"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Profile image</span>
              <input
                ref={imageInputRef}
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
              />
              <span className="field-hint">Optional · image files up to 5 MB</span>
            </label>
          </div>

          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Student profile preview" />
              <span>{imageFile ? imageFile.name : "Current profile image"}</span>
            </div>
          )}

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {submitButtonLabel}
            </button>
            {editingId && (
              <button className="secondary-btn" type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="users-container" aria-labelledby="students-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DIRECTORY</p>
            <h2 id="students-title">All Students <span className="count">{students.length}</span></h2>
          </div>
          <button className="secondary-btn refresh-btn" type="button" onClick={fetchStudents} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        <p className="delete-notice">
          Deleting students requires admin authorization. The current API has no admin login, so deletion is disabled.
        </p>

        {studentsContent}
      </section>
    </main>
  );
}

export default App;
