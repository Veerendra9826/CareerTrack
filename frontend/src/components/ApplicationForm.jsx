
function ApplicationForm({
  onAddApplication,
  onUpdateApplication,
  onClose,
  editingApplication
}) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const application = {
      id: editingApplication ? editingApplication.id : Date.now(),
      company: formData.get("company").trim(),
      position: formData.get("position").trim(),
      email: formData.get("email").trim(),
      location: formData.get("location").trim(),
      status: formData.get("status"),
      date: formData.get("date"),
      recruiter: formData.get("recruiter").trim(),
      followUpDate: formData.get("followUpDate"),
      notes: formData.get("notes").trim()
    };

    if (editingApplication) {
      onUpdateApplication(application);
    } else {
      onAddApplication(application);
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-xl">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {editingApplication ? "Edit Application" : "Add Application"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-slate-500 hover:text-red-500 text-xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Company Name
            </label>
            <input
              name="company"
              type="text"
              defaultValue={editingApplication?.company || ""}
              placeholder="Enter company name"
              required
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Job Position
            </label>
            <input
              name="position"
              type="text"
              defaultValue={editingApplication?.position || ""}
              placeholder="Enter job position"
              required
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Contact Email
            </label>
            <input
              name="email"
              type="email"
              defaultValue={editingApplication?.email || ""}
              placeholder="Enter contact email"
              required
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Job Location
            </label>
            <input
              name="location"
              type="text"
              defaultValue={editingApplication?.location || ""}
              placeholder="Enter job location"
              required
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Application Status
            </label>
            <select
              name="status"
              defaultValue={editingApplication?.status || "Applied"}
              className="w-full border border-slate-300 rounded-lg p-3 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Application Date
            </label>
            <input
              name="date"
              type="date"
              defaultValue={editingApplication?.date || ""}
              required
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="font-semibold text-slate-800 mb-3">
              Follow-up Details
            </h3>

            <label className="block text-sm font-medium text-slate-700 mb-1">
              Recruiter / HR Name
            </label>
            <input
              name="recruiter"
              type="text"
              defaultValue={editingApplication?.recruiter || ""}
              placeholder="Enter recruiter name (optional)"
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Follow-up Date
            </label>
            <input
              name="followUpDate"
              type="date"
              defaultValue={editingApplication?.followUpDate || ""}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Interview Notes / Remarks
            </label>
            <textarea
              name="notes"
              rows="4"
              defaultValue={editingApplication?.notes || ""}
              placeholder="Add interview details, HR discussion, or other notes..."
              className="w-full border border-slate-300 rounded-lg p-3 outline-none resize-y focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              {editingApplication ? "Update Application" : "Save Application"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;
