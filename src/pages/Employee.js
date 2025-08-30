import React from "react";
import { Routes, Route} from "react-router-dom";
import EmployeeSidebar from "../components/EmployeeSidebar";
import ApplyLeave from "../components/ApplyLeave";
import HolidayList from "../components/HolidayList";
import LeaveHistory from "../components/LeaveHistory";
import GetEmployee from "../components/GetEmployee";

const Employee = () => {
  return (
    <div className="page-container">
      <EmployeeSidebar />
      <div className="content">
        <Routes>
          <Route path="apply-leave" element={<ApplyLeave />} />
          <Route path="holiday-list" element={<HolidayList />} />
          <Route path="leave-history" element={<LeaveHistory />} />
          <Route index element = {<GetEmployee />} />
        </Routes>
      </div>
    </div>
  );
};

export default Employee;
