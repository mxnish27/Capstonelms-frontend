import React from "react";

const Navbar = ({ isAuthenticated = true, onLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <span className="navbar-brand fw-bold text-primary">
          Leave Management
        </span>
        <div className="ms-auto">
          {isAuthenticated ? (
            <button
              onClick={onLogout}
              className="btn btn-danger btn-sm"
            >
              Logout
            </button>
          ) : (
            <button className="btn btn-success btn-sm">
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
