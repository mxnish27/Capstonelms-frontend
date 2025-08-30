import React from "react";
import { NavLink } from "react-router-dom";
import "./../style/sidebar.css";

const EmployeeSidebar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <NavLink
            to=""
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            My profile
          </NavLink>
        </li>
        <li>
          <NavLink
            to="apply-leave"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Apply Leave
          </NavLink>
        </li>
        <li>
          <NavLink
            to="holiday-list"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Holiday List
          </NavLink>
        </li>
        <li>
          <NavLink
            to="leave-history"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Leave History
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default EmployeeSidebar;
