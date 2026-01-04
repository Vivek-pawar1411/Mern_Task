import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import Loader from "../components/Loader";

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [sources, setSources] = useState([]);
  const [selectedSource, setSelectedSource] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchSources = async () => {
    const { data } = await api.get("/api/sources");
    setSources(data.sources);
  };

  const fetchLeads = async (sourceId = "") => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/leads", {
        params: sourceId ? { sourceId } : {}
      });
      setLeads(data.leads);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSources();
    fetchLeads();
  }, []);

  useEffect(() => {
    fetchLeads(selectedSource);
  }, [selectedSource]);

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>Leads</h2>
        <div className="filter">
          <label>Filter by source: </label>
          <select value={selectedSource} onChange={(e) => setSelectedSource(e.target.value)}>
            <option value="">All</option>
            {sources.map((s) => (
              <option key={s.sourceId} value={s.sourceId}>
                {s.sourceName}
              </option>
            ))}
          </select>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Source ID</th>
                <th>Origin</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead._id}>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td className={lead.status === "valid" ? "success" : "error"}>{lead.status}</td>
                  <td>{lead.sourceId}</td>
                  <td>{lead.origin}</td>
                  <td>{new Date(lead.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default Leads;
