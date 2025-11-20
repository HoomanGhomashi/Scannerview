import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const scanData = [
  { name: "Scan 1", height: 175, volume: 65, width: 40 },
  { name: "Scan 2", height: 176, volume: 66, width: 41 },
  { name: "Scan 3", height: 177, volume: 67, width: 42 },
];

export function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="dashboard">

      {/* User Info Card */}
      <div className="card user-card">
        <h3>User Information</h3>
        <p><strong>Username:</strong> {user?.username}</p>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>

      {/* Scan Info */}
      <div className="card scan-info">
        <h3>Last Scan</h3>
        <p><strong>Date:</strong> 2025-07-15</p>
        <p><strong>Type:</strong> Full Body Scan</p>
      </div>

      {/* Chart */}
      <div className="card chart-card">
        <h3>Body Metrics</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={scanData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Line type="monotone" dataKey="height" stroke="#2563eb" />
            <Line type="monotone" dataKey="volume" stroke="#16a34a" />
            <Line type="monotone" dataKey="width" stroke="#dc2626" />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
