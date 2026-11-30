import { useMemo } from "react";
import { useAuth } from "../../context/AuthContext";
import PageIntro from "../../components/PageIntro";
import StatsCard from "../../components/StatsCard";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const sampleData = [
  { day: "Mon", donations: 3 },
  { day: "Tue", donations: 6 },
  { day: "Wed", donations: 4 },
  { day: "Thu", donations: 7 },
  { day: "Fri", donations: 2 },
  { day: "Sat", donations: 5 },
  { day: "Sun", donations: 4 }
];

const Dashboard = () => {
  const { user } = useAuth();

  const greeting = useMemo(() => {
    if (!user) return "Dashboard";
    switch (user.role) {
      case "admin":
        return "Admin control room";
      case "donor":
        return "Donor dashboard";
      default:
        return "Receiver dashboard";
    }
  }, [user]);

  return (
    <div className="layout-grid page-space">
      <PageIntro
        title={greeting}
        subtitle="Track appointments, print receipts, and view your history."
        align="left"
      />
      <section className="dashboard__stats">
        <StatsCard label="Upcoming appointments" value="2" helper="Next one: 24 Nov" />
        <StatsCard label="Lifetime donations" value="08" helper="Last donation 15 days ago" />
        <StatsCard label="Approved requests" value="14" helper="3 critical" />
      </section>

      {user?.role === "admin" ? (
        <section className="card dashboard__chart">
          <h3>Daily donations</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={sampleData}>
              <defs>
                <linearGradient id="colorDonate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0F4415" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0F4415" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="donations"
                stroke="#0F4415"
                fillOpacity={1}
                fill="url(#colorDonate)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </section>
      ) : (
        <section className="card dashboard__list">
          <h3>Your history</h3>
          <ul>
            <li>
              <strong>Token #LN-1045</strong>
              <span>Lab: Agha Khan • 18 Nov • Completed</span>
            </li>
            <li>
              <strong>Token #LN-1020</strong>
              <span>Lab: DOW Labs • 09 Nov • Completed</span>
            </li>
          </ul>
        </section>
      )}
    </div>
  );
};

export default Dashboard;

