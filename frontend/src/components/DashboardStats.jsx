
function DashboardStats({ applications }) {

  const total = applications.length;

  const applied = applications.filter(
    app => app.status === "Applied"
  ).length;

  const interview = applications.filter(
    app => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    app => app.status === "Selected"
  ).length;

  const rejected = applications.filter(
    app => app.status === "Rejected"
  ).length;

  const stats = [
    { title: "Total Applications", count: total, color: "text-slate-800" },
    { title: "Applied", count: applied, color: "text-blue-600" },
    { title: "Interviews", count: interview, color: "text-orange-500" },
    { title: "Selected", count: selected, color: "text-green-600" },
    { title: "Rejected", count: rejected, color: "text-red-500" },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">

      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-white p-6 rounded-xl shadow-sm"
        >
          <p className="text-slate-500 text-sm">
            {stat.title}
          </p>

          <h3 className={`text-3xl font-bold mt-3 ${stat.color}`}>
            {stat.count}
          </h3>
        </div>
      ))}

    </section>
  );
}

export default DashboardStats;
