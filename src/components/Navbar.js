import React from "react";
import "./../style/navbar.css";

const Navbar = ({ isAuthenticated = true, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">Leave Management System</div>
      <div className="navbar-right">
        {isAuthenticated ? (
          <button onClick={onLogout} className="btn-logout">
            Logout
          </button>
        ) : (
          <button className="btn-login">Login</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
