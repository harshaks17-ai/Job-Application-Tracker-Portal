import { BriefcaseBusiness, LayoutDashboard, LogOut, Plus, UserPlus } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <Link to="/dashboard" className="brand">
        <BriefcaseBusiness size={24} />
        <span>JobTrack Portal</span>
      </Link>
      <nav className="nav-links">
        {user ? (
          <>
            <NavLink to="/dashboard">
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/applications">Applications</NavLink>
            <NavLink to="/applications/new">
              <Plus size={18} /> Add
            </NavLink>
            <button className="ghost-button" onClick={handleLogout} type="button">
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">
              <UserPlus size={18} /> Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

