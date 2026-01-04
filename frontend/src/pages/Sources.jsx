import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import CopyButton from "../components/CopyButton";
import Loader from "../components/Loader";

const Sources = () => {
  const [sources, setSources] = useState([]);
  const [sourceName, setSourceName] = useState("");
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const fetchSources = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/sources");
      setSources(data.sources);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load sources");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSources();
  }, []);

  const createSource = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError("");
    try {
      await api.post("/api/sources", { sourceName });
      setSourceName("");
      await fetchSources();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create source");
    } finally {
      setCreating(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>Manage Sources</h2>
        <form onSubmit={createSource} className="inline-form">
          <input
            value={sourceName}
            onChange={(e) => setSourceName(e.target.value)}
            placeholder="Source name"
            required
          />
          <button className="btn-primary" type="submit" disabled={creating}>
            {creating ? "Creating..." : "Create Source"}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
        {loading ? (
          <Loader />
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Source ID</th>
                <th>API Key</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s) => (
                <tr key={s._id}>
                  <td>{s.sourceName}</td>
                  <td>{s.sourceId}</td>
                  <td className="api-key">
                    {s.apiKey} <CopyButton text={s.apiKey} />
                  </td>
                  <td>{new Date(s.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default Sources;
