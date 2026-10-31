import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "./Charts.css";

const defaultData = [
  { month: "Jan", orders: 320, revenue: 45000 },
  { month: "Feb", orders: 410, revenue: 52000 },
  { month: "Mar", orders: 380, revenue: 48000 },
  { month: "Apr", orders: 520, revenue: 65000 },
  { month: "May", orders: 610, revenue: 72000 },
  { month: "Jun", orders: 700, revenue: 85000 },
];

const Charts = ({
  title = "Orders & Revenue",
  data = defaultData,
  type = "bar",
}) => {
  return (
    <div className="chart-card">

      <div className="chart-header">
        <div>
          <h2>{title}</h2>
          <p>Performance overview</p>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">

          {type === "line" ? (
            <LineChart data={data}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="orders"
                name="Orders"
                strokeWidth={3}
                stroke="#ff6b35"
              />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                strokeWidth={3}
                stroke="#22c55e"
              />

            </LineChart>
          ) : (
            <BarChart data={data}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="orders"
                name="Orders"
                fill="#ff6b35"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#22c55e"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>
          )}

        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Charts;