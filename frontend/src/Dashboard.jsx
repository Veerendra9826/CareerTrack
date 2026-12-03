
import { useEffect, useMemo, useState } from "react";
import ExportApplications from "./components/ExportApplications";
import ApplicationForm from "./components/ApplicationForm";
import DashboardStats from "./components/DashboardStats";
import ApplicationList from "./components/ApplicationList";
import ApplicationDetails from "./components/ApplicationDetails";
import AnalyticsCharts from "./components/AnalyticsCharts";
import ImportApplications from "./components/ImportApplications";

import { useAuth } from "./context/AuthContext";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/applications`;

// Format MongoDB application
function formatApplication(app) {
  return {
    ...app,
    id: app._id,
    date: app.date
      ? new Date(app.date).toISOString().slice(0, 10)
      : "",
    followUpDate: app.followUpDate
      ? new Date(app.followUpDate).toISOString().slice(0, 10)
      : "",
  };
}

function Dashboard() {
  const { token, user, logout } = useAuth();

  const [applications, setApplications] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Authentication headers
  const getAuthHeaders = (includeContentType = false) => ({
    Authorization: `Bearer ${token}`,
    ...(includeContentType && {
      "Content-Type": "application/json",
    }),
  });

  // Fetch applications
  async function fetchApplications() {
    if (!token) {
      setApplications([]);
      setLoading(false);
      setError("Please login to continue.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch applications");
      }

      setApplications(result.data.map(formatApplication));
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchApplications();
  }, [token]);

  // Add application
  async function handleAddApplication(application) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify(application),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add application");
      }

      setApplications((previous) => [
        formatApplication(result.data),
        ...previous,
      ]);

      alert("Application saved successfully!");
    } catch (error) {
      alert(error.message);
    }
  }

 // Import applications from CSV with duplicate detection
async function handleImportApplications(importedApplications) {
  const getDuplicateKey = (app) =>
    [
      app.company?.trim().toLowerCase(),
      app.position?.trim().toLowerCase(),
      app.email?.trim().toLowerCase(),
    ].join("|");

  const existingKeys = new Set(
    applications.map(getDuplicateKey)
  );

  const uniqueApplications = [];

  for (const app of importedApplications) {
    const key = getDuplicateKey(app);

    if (!existingKeys.has(key)) {
      existingKeys.add(key);
      uniqueApplications.push(app);
    }
  }

  const skippedCount =
    importedApplications.length - uniqueApplications.length;

  const savedApplications = [];

  for (const application of uniqueApplications) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: getAuthHeaders(true),
      body: JSON.stringify(application),
    });

    const result = await response.json();

    if (!response.ok) {
      if (savedApplications.length > 0) {
        setApplications((previous) => [
          ...savedApplications.reverse(),
          ...previous,
        ]);
      }

      throw new Error(
        `${savedApplications.length} imported, ${skippedCount} duplicates skipped. ${result.message || "Import failed."}`
      );
    }

    savedApplications.push(formatApplication(result.data));
  }

  setApplications((previous) => [
    ...savedApplications.reverse(),
    ...previous,
  ]);

  return {
    importedCount: savedApplications.length,
    skippedCount,
  };
}

  // Delete application
  async function handleDeleteApplication(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete application");
      }

      setApplications((previous) =>
        previous.filter((app) => app.id !== id)
      );

      if (selectedApplication?.id === id) {
        setSelectedApplication(null);
      }

      alert("Application deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  }

  // Edit application
  function handleEditApplication(application) {
    setSelectedApplication(null);
    setEditingApplication(application);
    setShowForm(true);
  }

  // Update application
  async function handleUpdateApplication(updatedApplication) {
    try {
      const response = await fetch(
        `${API_URL}/${updatedApplication.id}`,
        {
          method: "PUT",
          headers: getAuthHeaders(true),
          body: JSON.stringify(updatedApplication),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update application");
      }

      const updated = formatApplication(result.data);

      setApplications((previous) =>
        previous.map((app) =>
          app.id === updated.id ? updated : app
        )
      );

      alert("Application updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  }

  // Close form
  function handleCloseForm() {
    setShowForm(false);
    setEditingApplication(null);
  }

  // Clear filters
  function handleClearFilters() {
    setSearchText("");
    setFilterStatus("All");
    setSortOrder("newest");
  }

  // Search, filter and sort
  const filteredApplications = useMemo(() => {
    let result = [...applications];

    if (searchText.trim()) {
      const search = searchText.toLowerCase().trim();

      result = result.filter(
        (app) =>
          app.company.toLowerCase().includes(search) ||
          app.position.toLowerCase().includes(search)
      );
    }

    if (filterStatus !== "All") {
      result = result.filter(
        (app) => app.status === filterStatus
      );
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime() || 0;
      const dateB = new Date(b.date).getTime() || 0;

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

    return result;
  }, [applications, searchText, filterStatus, sortOrder]);

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-6 hidden md:flex md:flex-col">

        <h1 className="text-2xl font-bold text-blue-600">
          CareerTrack
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          Job Application Tracker
        </p>

        <nav className="mt-10 space-y-3">
          <a
            href="#dashboard"
            className="block bg-blue-50 text-blue-600 p-3 rounded-lg font-medium"
          >
            📊 Dashboard
          </a>

          <a
            href="#applications"
            className="block text-slate-600 p-3 rounded-lg hover:bg-slate-100"
          >
            📁 Applications
          </a>

          <a
            href="#settings"
            className="block text-slate-600 p-3 rounded-lg hover:bg-slate-100"
          >
            ⚙️ Settings
          </a>
        </nav>

        <div className="mt-auto pt-8 border-t border-slate-200">
          <p className="text-sm font-semibold text-slate-700">
            {user?.name || "User"}
          </p>

          <p className="text-xs text-slate-500 mt-1 break-all">
            {user?.email}
          </p>

          <button
            onClick={logout}
            className="w-full mt-4 text-left text-red-600 hover:bg-red-50 p-3 rounded-lg cursor-pointer"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        id="dashboard"
        className="flex-1 min-w-0 p-5 md:p-10"
      >

       {/* Header */}
<header className="flex flex-wrap justify-between items-center gap-4 mb-10">
  <div>
    <h2 className="text-2xl font-bold text-slate-800">
      Dashboard
    </h2>

    <p className="text-slate-500 mt-1">
      Welcome back, {user?.name || "User"}!
    </p>
  </div>

  <div className="flex flex-wrap items-center gap-3">
    {/* Export CSV */}
    <ExportApplications applications={applications} />
    <ImportApplications onImportApplications={handleImportApplications} />

    

    {/* Add Application */}
    <button
      onClick={() => {
        setEditingApplication(null);
        setShowForm(true);
      }}
      className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 cursor-pointer"
    >
      + Add Application
    </button>

    {/* Mobile Logout */}
    <button
      onClick={logout}
      className="md:hidden bg-white border border-slate-300 px-4 py-3 rounded-lg"
    >
      Logout
    </button>
  </div>
</header>

        {/* Dashboard Statistics */}
        <DashboardStats applications={applications} />

        {/* Analytics Charts */}
        <AnalyticsCharts applications={applications} />

        {/* Applications Section */}
        <section
          id="applications"
          className="bg-white rounded-xl shadow-sm p-5 mt-8 scroll-mt-6"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-4">
            Manage Applications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search company or position..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={filterStatus}
              onChange={(event) => setFilterStatus(event.target.value)}
              className="w-full border border-slate-300 rounded-lg p-3 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className="w-full border border-slate-300 rounded-lg p-3 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          <div className="flex justify-between items-center gap-3 mt-4">
            <p className="text-sm text-slate-500">
              Showing {filteredApplications.length} of {applications.length} applications
            </p>

            <button
              onClick={handleClearFilters}
              className="text-sm text-blue-600 font-medium cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        </section>

        {/* Loading */}
        {loading && (
          <p className="text-center text-slate-500 mt-10">
            Loading applications...
          </p>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mt-8">
            {error}

            <button
              onClick={fetchApplications}
              className="ml-3 underline cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Application List */}
        {!loading && !error && (
          <div className="mt-8">
            <ApplicationList
              applications={filteredApplications}
              onDelete={handleDeleteApplication}
              onEdit={handleEditApplication}
              onView={setSelectedApplication}
            />
          </div>
        )}

        {/* Application Form */}
        {showForm && (
          <ApplicationForm
            onAddApplication={handleAddApplication}
            onUpdateApplication={handleUpdateApplication}
            editingApplication={editingApplication}
            onClose={handleCloseForm}
          />
        )}

        {/* Application Details */}
        {selectedApplication && (
          <ApplicationDetails
            application={applications.find(
              (app) => app.id === selectedApplication.id
            )}
            onClose={() => setSelectedApplication(null)}
            onEdit={handleEditApplication}
          />
        )}

        {/* Settings */}
        <section
          id="settings"
          className="bg-white rounded-xl shadow-sm p-6 mt-10 scroll-mt-6"
        >
          <h3 className="text-xl font-bold text-slate-800">
            Account Settings
          </h3>

          <p className="text-slate-500 mt-1">
            Manage your CareerTrack account information.
          </p>

          <div className="border border-slate-200 rounded-xl p-5 mt-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl font-bold">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div>
                <h4 className="font-semibold text-slate-800">
                  Profile Information
                </h4>

                <p className="text-sm text-slate-500">
                  Your registered account details
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">
                  Full Name
                </label>
                <p className="font-medium text-slate-800">
                  {user?.name || "Not available"}
                </p>
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-1">
                  Email Address
                </label>
                <p className="font-medium text-slate-800 break-all">
                  {user?.email || "Not available"}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 mt-6">
            <h4 className="font-semibold text-slate-800">
              Account Actions
            </h4>

            <p className="text-sm text-slate-500 mt-1">
              Sign out of your CareerTrack account.
            </p>

            <button
              onClick={logout}
              className="mt-4 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-slate-400 mt-10 pb-4">
          © {new Date().getFullYear()} CareerTrack. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
