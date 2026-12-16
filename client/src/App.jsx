
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/applications";

const statuses = [
  "All",
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
];

function App() {
  const [applications, setApplications] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch applications from backend
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setApplications(response.data.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
      setError("Unable to load applications. Please check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Filter applications
  const filteredApps =
    selectedFilter === "All"
      ? applications
      : applications.filter(
          (app) => app.status === selectedFilter
        );

  // Statistics
  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  return (
    <div className="App">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>JobTrack</h2>
        </div>

        <nav className="nav-links">
          <a href="#dashboard" className="active">
            Dashboard
          </a>
          <a href="#applications">My Applications</a>
          <a href="#settings">Settings</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <div>
            <h1>Welcome to JobTrack</h1>
            <p>Track and manage your job applications.</p>
          </div>

          <button className="add-app-btn" disabled>
            + Add Application
          </button>
        </header>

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

        <section className="applications-section" id="applications">
          <div className="section-header">
            <h2>My Applications</h2>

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
          ) : error ? (
            <div className="no-apps">
              <p>{error}</p>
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
                        {new Date(
                          app.applicationDate
                        ).toLocaleDateString()}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${app.status.toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn edit" disabled>
                          Edit
                        </button>
                        <button className="action-btn delete" disabled>
                          Delete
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
