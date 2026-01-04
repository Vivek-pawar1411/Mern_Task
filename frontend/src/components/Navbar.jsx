import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="brand">Lead Validation</span>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/sources">Sources</Link>
        <Link to="/leads">Leads</Link>
      </div>
      <div className="nav-right">
        {user && <span className="user">Hi, {user.name}</span>}
        <button onClick={handleLogout} className="btn-secondary">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
