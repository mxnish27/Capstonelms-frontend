import React, { useEffect, useState } from "react";
import "../style/table.css";
import "../style/managerEmployees.css";
const DUMMY_EMPLOYEES = [
  {
    empId: "E1001",
    firstName: "Satyam",
    lastName: "Kumar",
    job: "Frontend Dev",
    managerId: "M200",
    email: "satyam@example.com",
  },
  {
    empId: "E1002",
    firstName: "Anita",
    lastName: "Sharma",
    job: "QA Engineer",
    managerId: "M200",
    email: "anita@example.com",
  },
  {
    empId: "E1003",
    firstName: "Rohit",
    lastName: "Singh",
    job: "Backend Dev",
    managerId: "M200",
    email: "rohit@example.com",
  },
];

const DUMMY_LEAVES = {
  E1001: [
    {
      id: 1,
      fromDate: "2025-09-10",
      toDate: "2025-09-12",
      type: "Casual",
      status: "Approved",
    },
    {
      id: 2,
      fromDate: "2025-07-02",
      toDate: "2025-07-03",
      type: "Medical",
      status: "Applied",
    },
  ],
  E1002: [
    {
      id: 3,
      fromDate: "2025-08-20",
      toDate: "2025-08-22",
      type: "Casual",
      status: "Rejected",
    },
  ],
  E1003: [],
};

const ManagerEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [loadingLeaves, setLoadingLeaves] = useState(false);

  useEffect(() => {
    setEmployees(DUMMY_EMPLOYEES);
  }, []);

  const handleViewLeaves = async (emp) => {
    setSelectedEmp(emp);
    setLoadingLeaves(true);

    // TODO: replace with real API call:
    // const res = await fetch(`/api/leaves?employeeId=${emp.empId}`);
    // const data = await res.json();
    const data = DUMMY_LEAVES[emp.empId] || [];

    // small delay to show loader feel (remove in real app)
    setTimeout(() => {
      setLeaves(data);
      setLoadingLeaves(false);
    }, 300);
  };

  return (
    <div className="mgr-wrapper">
      <div className="mgr-card">
        <div className="mgr-header">
          <h2>My Team</h2>
          <p className="mgr-subtitle">Employees reporting to you</p>
        </div>

        <table className="styled-table">
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Job</th>
              <th>Email</th>
              <th style={{ width: 160 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.length ? (
              employees.map((emp) => (
                <tr key={emp.empId}>
                  <td>{emp.empId}</td>
                  <td>
                    {emp.firstName} {emp.lastName}
                  </td>
                  <td>{emp.job}</td>
                  <td>{emp.email}</td>
                  <td>
                    <button
                      className="btn view-btn"
                      onClick={() => handleViewLeaves(emp)}
                    >
                      View Leave History
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mgr-card">
        <div className="mgr-header">
          <h3>
            Leave History{" "}
            {selectedEmp
              ? `— ${selectedEmp.firstName} ${selectedEmp.lastName} (${selectedEmp.empId})`
              : ""}
          </h3>
          {!selectedEmp && (
            <p className="mgr-subtitle">
              Select an employee to view their leaves
            </p>
          )}
        </div>

        {loadingLeaves ? (
          <div className="loader">Loading leaves…</div>
        ) : selectedEmp ? (
          <table className="styled-table">
            <thead>
              <tr>
                <th>#</th>
                <th>From</th>
                <th>To</th>
                <th>Type</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length ? (
                leaves.map((lv, idx) => (
                  <tr key={lv.id}>
                    <td>{idx + 1}</td>
                    <td>{lv.fromDate}</td>
                    <td>{lv.toDate}</td>
                    <td>{lv.type}</td>
                    <td className={`status-tag ${lv.status.toLowerCase()}`}>
                      {lv.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">
                    No leave history
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        ) : null}
      </div>
    </div>
  );
};

export default ManagerEmployees;
