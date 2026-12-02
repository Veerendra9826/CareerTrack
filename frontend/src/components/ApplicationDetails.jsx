
function ApplicationDetails({ application, onClose, onEdit }) {
  if (!application) return null;

  const details = [
    { label: "Company", value: application.company },
    { label: "Job Position", value: application.position },
    { label: "Contact Email", value: application.email },
    { label: "Job Location", value: application.location },
    { label: "Application Date", value: application.date },
    { label: "Application Status", value: application.status },
    { label: "Recruiter / HR", value: application.recruiter || "Not provided" },
    { label: "Follow-up Date", value: application.followUpDate || "Not scheduled" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl p-6">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Application Details
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Complete information about this application
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-500 hover:text-red-500 text-2xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {details.map((item) => (
            <div key={item.label} className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">
                {item.label}
              </p>
              <p className="font-semibold text-slate-800 break-words">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="font-bold text-slate-800 mb-2">
            Interview Notes / Remarks
          </h3>

          <div className="bg-slate-50 rounded-xl p-4 min-h-24">
            <p className="text-slate-600 whitespace-pre-wrap">
              {application.notes || "No notes added yet."}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => onEdit(application)}
            className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Edit Application
          </button>
        </div>

      </div>
    </div>
  );
}

export default ApplicationDetails;
