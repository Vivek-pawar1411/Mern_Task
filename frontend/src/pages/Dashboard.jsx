import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import Loader from "../components/Loader";

const Dashboard = () => {
  const [stats, setStats] = useState({ sources: 0, leads: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [sourcesRes, leadsRes] = await Promise.all([
          api.get("/api/sources"),
          api.get("/api/leads")
        ]);
        setStats({ sources: sourcesRes.data.sources.length, leads: leadsRes.data.leads.length });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>Dashboard</h2>
        {loading ? (
          <Loader />
        ) : (
          <div className="cards">
            <div className="card">
              <h3>Sources</h3>
              <p>{stats.sources}</p>
            </div>
            <div className="card">
              <h3>Leads</h3>
              <p>{stats.leads}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;
