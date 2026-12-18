
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/applications";

const statuses = [
  "All",
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
];

const initialForm = {
  companyName: "",
  role: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  applicationDate: new Date().toISOString().split("T")[0],
  salary: "",
  jobLink: "",
  notes: "",
};

function App() {
  const [applications, setApplications] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch applications from MongoDB through the backend
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      setApplications(response.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load applications. Please check the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Automatically hide success messages
  useEffect(() => {
    if (!successMessage) return;

    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

 const filteredApps = applications.filter((app) => {
  const matchesStatus =
    selectedFilter === "All" || app.status === selectedFilter;

  const search = searchTerm.toLowerCase().trim();

  const matchesSearch =
    app.companyName?.toLowerCase().includes(search) ||
    app.role?.toLowerCase().includes(search) ||
    app.location?.toLowerCase().includes(search);

  return matchesStatus && matchesSearch;
});

  // Dashboard statistics
  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open form for adding a new application
  const handleAdd = () => {
    setEditingId(null);
    setFormData({ ...initialForm });
    setError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  // Open form with existing application details
  const handleEdit = (app) => {
    setEditingId(app._id);

    setFormData({
      companyName: app.companyName || "",
      role: app.role || "",
      location: app.location || "",
      jobType: app.jobType || "Full-time",
      status: app.status || "Applied",
      applicationDate: app.applicationDate
        ? new Date(app.applicationDate).toISOString().split("T")[0]
        : "",
      salary: app.salary || "",
      jobLink: app.jobLink || "",
      notes: app.notes || "",
    });

    setError("");
    setSuccessMessage("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Add or update an application
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    // Basic frontend validation
    if (!formData.companyName.trim()) {
      setError("Company name is required.");
      return;
    }

    if (!formData.role.trim()) {
      setError("Job role is required.");
      return;
    }

    if (
      formData.jobLink.trim() &&
      !/^https?:\/\/[^\s]+$/i.test(formData.jobLink.trim())
    ) {
      setError("Please enter a valid HTTP or HTTPS job link.");
      return;
    }

    const cleanedData = {
      ...formData,
      companyName: formData.companyName.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      jobLink: formData.jobLink.trim(),
      salary: formData.salary.trim(),
      notes: formData.notes.trim(),
    };

    try {
      setSaving(true);

      if (editingId) {
        // Update existing application
        await axios.put(
          `${API_URL}/${editingId}`,
          cleanedData
        );

        setSuccessMessage("Application updated successfully!");
      } else {
        // Add new application
        await axios.post(API_URL, cleanedData);

        setSuccessMessage("Application added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setFormData({ ...initialForm });

      // Refresh the list with the latest database records
      await fetchApplications();
    } catch (err) {
      console.error("Save error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to save application. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete an application
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    setError("");
    setSuccessMessage("");

    try {
      setDeletingId(id);

      await axios.delete(`${API_URL}/${id}`);

      setApplications((prev) =>
        prev.filter((app) => app._id !== id)
      );

      setSuccessMessage("Application deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete application. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Close and reset the form
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ ...initialForm });
    setError("");
  };

  return (
    <div className="App">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>ApplyTrack</h2>
        </div>

        <nav className="nav-links">
          <a href="#dashboard" className="active">
            Dashboard
          </a>
          <a href="#applications">My Applications</a>
          <a href="#settings">Settings</a>
        </nav>
      </aside>

      {/* Main dashboard */}
      <main className="main-content" id="dashboard">
        {/* Top bar */}
        <header className="top-bar">
          <div>
            <h1>Welcome to ApplyTrack</h1>
            <p>Track and manage your job applications.</p>
          </div>

          <button
            className="add-app-btn"
            onClick={handleAdd}
            disabled={saving}
          >
            + Add Application
          </button>
        </header>

        {/* Success and error messages */}
        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Add/Edit form */}
        {showForm && (
          <section className="form-section">
            <h2>
              {editingId ? "Edit Application" : "Add New Application"}
            </h2>

            <form onSubmit={handleSubmit} className="application-form">
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Job Role *</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="Enter job role"
                  required
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Pune"
                />
              </div>

              <div className="form-group">
                <label>Job Type</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="form-group">
                <label>Application Date</label>
                <input
                  type="date"
                  name="applicationDate"
                  value={formData.applicationDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Salary</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. 5 LPA"
                />
              </div>

              <div className="form-group">
                <label>Job Link</label>
                <input
                  type="url"
                  name="jobLink"
                  value={formData.jobLink}
                  onChange={handleChange}
                  placeholder="https://example.com/job"
                />
              </div>

              <div className="form-group full-width">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add any additional notes..."
                  rows="3"
                />
              </div>

              <div className="form-actions full-width">
                <button
                  type="submit"
                  className="save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Application"
                    : "Save Application"}
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Statistics cards */}
        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon applied">📝</div>
            <div className="stat-info">
              <h3>Total Applications</h3>
              <p>{totalApplications}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon interview">💬</div>
            <div className="stat-info">
              <h3>Interviews</h3>
              <p>{interviewCount}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon selected">✅</div>
            <div className="stat-info">
              <h3>Offers</h3>
              <p>{selectedCount}</p>
            </div>
          </div>
        </section>

        {/* Applications table */}
        <section className="applications-section" id="applications">
          <div className="section-header">
            
            <h2>My Applications</h2>
            <input
  type="text"
  className="search-input"
  placeholder="Search company, role or location..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
            <div className="filter-wrapper">
              {statuses.map((status) => (
                <button
                  key={status}
                  className={`filter-btn ${
                    selectedFilter === status ? "active" : ""
                  }`}
                  onClick={() => setSelectedFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="no-apps">
              <p>Loading applications...</p>
            </div>
          ) : error && applications.length === 0 ? (
            <div className="no-apps">
              <p>Unable to display applications.</p>
              <button onClick={fetchApplications}>
                Try Again
              </button>
            </div>
          ) : filteredApps.length > 0 ? (
            <div className="table-wrapper">
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Location</th>
                    <th>Application Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApps.map((app) => (
                    <tr key={app._id}>
                      <td>{app.companyName}</td>
                      <td>{app.role}</td>
                      <td>{app.location || "Not specified"}</td>
                      <td>
                        {app.applicationDate
                          ? new Date(
                              app.applicationDate
                            ).toLocaleDateString()
                          : "Not specified"}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${app.status.toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="action-btn edit"
                          onClick={() => handleEdit(app)}
                          disabled={saving || deletingId !== null}
                        >
                          Edit
                        </button>

                        <button
                          className="action-btn delete"
                          onClick={() => handleDelete(app._id)}
                          disabled={deletingId !== null || saving}
                        >
                          {deletingId === app._id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="no-apps">
              <h3>No applications found</h3>
              <p>
                {selectedFilter === "All"
                  ? "You haven't added any applications yet."
                  : `No applications with status ${selectedFilter}.`}
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
