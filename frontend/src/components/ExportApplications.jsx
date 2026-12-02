
function ExportApplications({ applications = [] }) {
  const handleExport = () => {
    if (applications.length === 0) {
      alert("No applications available to export.");
      return;
    }

    const headers = [
      "Company",
      "Position",
      "Email",
      "Location",
      "Status",
      "Application Date",
      "Recruiter",
      "Follow Up Date",
      "Notes",
    ];

    const rows = applications.map((app) => [
      app.company,
      app.position,
      app.email,
      app.location,
      app.status,
      app.date,
      app.recruiter,
      app.followUpDate,
      app.notes,
    ]);

    // Escape CSV values safely
    const escapeCSV = (value) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    // Add BOM for Excel UTF-8 compatibility
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CareerTrack_Applications.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className="bg-white border border-slate-300 text-slate-700 px-5 py-3 rounded-lg hover:bg-slate-50 cursor-pointer transition"
    >
      <span className="mr-2">📥</span>
      Export CSV
    </button>
  );
}

export default ExportApplications;
