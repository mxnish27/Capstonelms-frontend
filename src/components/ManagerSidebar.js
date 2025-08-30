import React from "react";
import { NavLink } from "react-router-dom";
import "./../style/sidebar.css";

const ManagerSidebar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <NavLink
            to=""
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Notification
          </NavLink>
        </li>
        <li>
          <NavLink
            to="view-employee"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            View Employees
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
            to="addemployee"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Add Employee
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default ManagerSidebar;
