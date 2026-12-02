
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const STATUS_COLORS = {
  Applied: "#3B82F6",
  Interview: "#F59E0B",
  Selected: "#10B981",
  Rejected: "#EF4444",
};

function AnalyticsCharts({ applications = [] }) {
  // Application status distribution
  const statusData = ["Applied", "Interview", "Selected", "Rejected"].map(
    (status) => ({
      name: status,
      value: applications.filter(
        (app) => app.status === status
      ).length,
    })
  );

  // Monthly application distribution (last 6 months)
  const monthlyData = [];

  const today = new Date();

  for (let i = 5; i >= 0; i--) {
    const monthDate = new Date(
      today.getFullYear(),
      today.getMonth() - i,
      1
    );

    const monthName = monthDate.toLocaleString("en-IN", {
      month: "short",
      year: "2-digit",
    });

    const count = applications.filter((app) => {
      if (!app.date) return false;

      const appDate = new Date(app.date);

      return (
        appDate.getMonth() === monthDate.getMonth() &&
        appDate.getFullYear() === monthDate.getFullYear()
      );
    }).length;

    monthlyData.push({
      month: monthName,
      applications: count,
    });
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

      {/* Application Status Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6">

        <h3 className="text-lg font-bold text-slate-800">
          Application Status
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          Distribution of your job applications
        </p>

        {applications.length === 0 ? (
          <div className="h-72 flex items-center justify-center text-slate-400">
            No application data available yet.
          </div>
        ) : (
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  innerRadius={55}
                  paddingAngle={3}
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={STATUS_COLORS[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Monthly Applications Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6">

        <h3 className="text-lg font-bold text-slate-800">
          Monthly Applications
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          Applications submitted during the last 6 months
        </p>

        <div className="h-72 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyData}
              margin={{
                top: 10,
                right: 10,
                left: -20,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Bar
                dataKey="applications"
                name="Applications"
                fill="#3B82F6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </section>
  );
}

export default AnalyticsCharts;
