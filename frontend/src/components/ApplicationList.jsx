
function ApplicationList({ applications, onDelete, onEdit, onView }) {
  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-xl p-10 mt-8 text-center shadow-sm">
        <div className="text-5xl mb-4">🔍</div>
        <h3 className="text-lg font-semibold text-slate-700">
          No Applications Found
        </h3>
        <p className="text-slate-500 mt-2">
          Try changing your search or filters, or add a new application.
        </p>
      </div>
    );
  }

  function getStatusStyle(status) {
    const styles = {
      Applied: "bg-blue-50 text-blue-700",
      Interview: "bg-orange-50 text-orange-700",
      Selected: "bg-green-50 text-green-700",
      Rejected: "bg-red-50 text-red-700",
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  }

  return (
    <section className="bg-white rounded-xl shadow-sm mt-8 p-6">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            Recent Applications
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Manage and track your job applications.
          </p>
        </div>

        <span className="text-sm bg-blue-50 text-blue-700 px-3 py-2 rounded-lg font-medium">
          {applications.length} Applications
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 text-sm">
              <th className="p-4 font-medium">Company</th>
              <th className="p-4 font-medium">Position</th>
              <th className="p-4 font-medium">Location</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr
                key={app.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition"
              >
                <td className="p-4 font-semibold text-slate-800">
                  {app.company}
                </td>

                <td className="p-4 text-slate-600">{app.position}</td>
                <td className="p-4 text-slate-600">{app.location}</td>

                <td className="p-4">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusStyle(app.status)}`}>
                    {app.status}
                  </span>
                </td>

                <td className="p-4 text-slate-600 whitespace-nowrap">
                  {app.date}
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onView(app)}
                      className="text-emerald-600 hover:text-emerald-800 font-medium cursor-pointer"
                    >
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() => onEdit(app)}
                      className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(app.id)}
                      className="text-red-500 hover:text-red-700 font-medium cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ApplicationList;
