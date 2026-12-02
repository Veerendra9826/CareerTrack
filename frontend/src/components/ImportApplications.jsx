
import { useState } from "react";
import Papa from "papaparse";

function ImportApplications({ onImportApplications }) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleFileImport = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        setMessage("");
        setError("");

        if (!file.name.toLowerCase().endsWith(".csv")) {
            setError("Please select a CSV file.");
            event.target.value = "";
            return;
        }

        setLoading(true);

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,

            complete: async (results) => {
                try {
                    const rows = results.data;

                    const requiredHeaders = [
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

                    const actualHeaders = results.meta.fields || [];

                    const missingHeaders = requiredHeaders.filter(
                        (header) => !actualHeaders.includes(header)
                    );

                    if (missingHeaders.length > 0) {
                        throw new Error(
                            `Missing CSV columns: ${missingHeaders.join(", ")}`
                        );
                    }

                    const applications = rows
                        .map((row) => ({
                            company: row.Company?.trim() || "",
                            position: row.Position?.trim() || "",
                            email: row.Email?.trim() || "",
                            location: row.Location?.trim() || "",
                            status: row.Status?.trim() || "Applied",
                            date: row["Application Date"]?.trim() || "",
                            recruiter: row.Recruiter?.trim() || "",
                            followUpDate: row["Follow Up Date"]?.trim() || "",
                            notes: row.Notes?.trim() || "",
                        }))
                        .filter(
                            (app) => app.company && app.position
                        );

                    if (applications.length === 0) {
                        throw new Error(
                            "No valid applications found in this CSV file."
                        );
                    }

                    const result = await onImportApplications(applications);

                    setMessage(
                        `${result.importedCount} applications imported successfully! ${result.skippedCount} duplicates skipped.`
                    );
                } catch (err) {
                    setError(err.message || "Import failed.");
                } finally {
                    setLoading(false);
                    event.target.value = "";
                }
            },

            error: () => {
                setError("Unable to read CSV file.");
                setLoading(false);
                event.target.value = "";
            },
        });
    };

    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor="csv-import"
                className="bg-white border border-slate-300 text-slate-700 px-5 py-3 rounded-lg hover:bg-slate-50 cursor-pointer text-center"
            >
                📤 Import CSV
            </label>

            <input
                id="csv-import"
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileImport}
                disabled={loading}
                className="hidden"
            />

            {loading && (
                <p className="text-sm text-blue-600">
                    Importing applications...
                </p>
            )}

            {message && (
                <p className="text-sm text-green-600">
                    {message}
                </p>
            )}

            {error && (
                <p className="text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

export default ImportApplications;
