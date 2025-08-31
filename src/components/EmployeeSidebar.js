import React from "react";
import { NavLink } from "react-router-dom";

const EmployeeSidebar = () => {
  return (
    <div className="d-flex flex-column vh-100 p-3 border-end" style={{ width: "220px" }}>
      <h5 className="mb-4">Employee Menu</h5>
      <ul className="nav nav-pills flex-column gap-2">
        <li className="nav-item">
          <NavLink 
            to="" 
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            My Profile
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="apply-leave" 
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Apply Leave
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="holiday-list" 
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Holiday List
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="leave-history" 
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Leave History
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default EmployeeSidebar;
