import {
  FaUsers,
  FaShoppingBag,
  FaRupeeSign,
  FaUtensils,
} from "react-icons/fa";

import "./Dashboard.css";

const Dashboard = ({
  title = "Dashboard",
  stats = [],
}) => {
  const defaultStats = [
    {
      title: "Total Users",
      value: "12,540",
      icon: <FaUsers />,
    },
    {
      title: "Total Orders",
      value: "8,420",
      icon: <FaShoppingBag />,
    },
    {
      title: "Revenue",
      value: "₹4,85,200",
      icon: <FaRupeeSign />,
    },
    {
      title: "Restaurants",
      value: "520",
      icon: <FaUtensils />,
    },
  ];

  const dashboardStats =
    stats.length > 0 ? stats : defaultStats;

  return (
    <section className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>{title}</h1>
          <p>
            Welcome back! Here's what's happening
            today.
          </p>
        </div>
      </div>

      <div className="dashboard-stats">
        {dashboardStats.map((stat, index) => (
          <div
            className="dashboard-stat-card"
            key={index}
          >
            <div className="dashboard-icon">
              {stat.icon}
            </div>

            <div>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>

              {stat.change && (
                <span className="stat-change">
                  {stat.change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Dashboard;