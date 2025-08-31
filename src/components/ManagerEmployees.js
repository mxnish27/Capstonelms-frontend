import React, { useEffect, useState } from "react";

const DUMMY_EMPLOYEES = [
  { empId: "E1001", firstName: "Satyam", lastName: "Kumar", job: "Frontend Dev", managerId: "M200", email: "satyam@example.com" },
  { empId: "E1002", firstName: "Anita", lastName: "Sharma", job: "QA Engineer", managerId: "M200", email: "anita@example.com" },
  { empId: "E1003", firstName: "Rohit", lastName: "Singh", job: "Backend Dev", managerId: "M200", email: "rohit@example.com" },
];

const DUMMY_LEAVES = {
  E1001: [
    { id: 1, fromDate: "2025-09-10", toDate: "2025-09-12", type: "Casual", status: "Approved" },
    { id: 2, fromDate: "2025-07-02", toDate: "2025-07-03", type: "Medical", status: "Applied" },
  ],
  E1002: [{ id: 3, fromDate: "2025-08-20", toDate: "2025-08-22", type: "Casual", status: "Rejected" }],
  E1003: [],
};

const statusBadgeClass = (status) => {
  switch (status.toLowerCase()) {
    case "approved":
      return "bg-success text-white";
    case "applied":
      return "bg-warning text-dark";
    case "rejected":
      return "bg-danger text-white";
    case "cancelled":
      return "bg-secondary text-white";
    case "withdrawn":
      return "bg-primary text-white";
    default:
      return "bg-light text-dark";
  }
};

const ManagerEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [loadingLeaves, setLoadingLeaves] = useState(false);

  useEffect(() => {
    setEmployees(DUMMY_EMPLOYEES);
  }, []);

  const handleViewLeaves = (emp) => {
    setSelectedEmp(emp);
    setLoadingLeaves(true);

    const data = DUMMY_LEAVES[emp.empId] || [];
    setTimeout(() => {
      setLeaves(data);
      setLoadingLeaves(false);
    }, 300);
  };

  return (
    <div className="container my-4">
      <div className="row g-4">
        {/* Employee Table */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="card-title text-primary">My Team</h4>
              <p className="text-muted mb-3">Employees reporting to you</p>
              <div className="table-responsive">
                <table className="table table-bordered table-striped text-center mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Emp ID</th>
                      <th>Name</th>
                      <th>Job</th>
                      <th>Email</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.length ? (
                      employees.map((emp) => (
                        <tr key={emp.empId}>
                          <td>{emp.empId}</td>
                          <td>{emp.firstName} {emp.lastName}</td>
                          <td>{emp.job}</td>
                          <td>{emp.email}</td>
                          <td>
                            <button className="btn btn-primary btn-sm" onClick={() => handleViewLeaves(emp)}>
                              View Leave History
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5">No employees found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Leave History */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-primary">
                Leave History {selectedEmp ? `— ${selectedEmp.firstName} ${selectedEmp.lastName} (${selectedEmp.empId})` : ""}
              </h5>
              {!selectedEmp && <p className="text-muted mb-3">Select an employee to view their leaves</p>}

              {loadingLeaves ? (
                <div className="text-center py-3 text-muted">Loading leaves…</div>
              ) : selectedEmp ? (
                <div className="table-responsive">
                  <table className="table table-bordered table-striped text-center mb-0">
                    <thead className="table-light">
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
                            <td>
                              <span className={`badge ${statusBadgeClass(lv.status)}`}>
                                {lv.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5">No leave history</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerEmployees;
