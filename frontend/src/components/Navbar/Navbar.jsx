import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge"></span>
          <span>Azure Bay Hotel</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>About Us</NavLink>
          <NavLink to="/services" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Services</NavLink>
          
          {!user ? (
            <>
              <NavLink to="/login" className={({ isActive }) => "nav-link auth-btn login-btn" + (isActive ? " active" : "")}>Login</NavLink>
              <NavLink to="/signup" className={({ isActive }) => "nav-link auth-btn signup-btn" + (isActive ? " active" : "")}>Sign Up</NavLink>
            </>
          ) : (
            <>
              <span className="nav-user">Hi, {user.name}</span>
              <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}