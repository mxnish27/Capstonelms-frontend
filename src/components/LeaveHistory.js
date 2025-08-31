import React from "react";

const LeaveHistory = () => {
  const leaveData = [
    {
      id: 1,
      fromDate: "2025-09-05",
      toDate: "2025-09-07",
      leaveType: "Casual",
      status: "Approved",
    },
    {
      id: 2,
      fromDate: "2025-09-10",
      toDate: "2025-09-12",
      leaveType: "Medical",
      status: "Applied",
    },
    {
      id: 3,
      fromDate: "2025-08-20",
      toDate: "2025-08-22",
      leaveType: "Casual",
      status: "Approved",
    },
  ];

  const today = new Date();

  const handleCancel = (id) => {
    alert(`Leave ID ${id} cancelled!`);
  };

  const handleWithdraw = (id) => {
    alert(`Leave ID ${id} withdrawn!`);
  };

  return (
    <div className="container my-4">
      <h2 className="mb-3 text-primary text-center">Leave History</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center">
          <thead className="table-light">
            <tr>
              <th>From Date</th>
              <th>To Date</th>
              <th>Leave Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaveData.map((leave) => {
              const leaveStart = new Date(leave.fromDate);
              const isFuture = leaveStart > today;

              return (
                <tr key={leave.id}>
                  <td>{leave.fromDate}</td>
                  <td>{leave.toDate}</td>
                  <td>{leave.leaveType}</td>
                  <td>{leave.status}</td>
                  <td>
                    {isFuture && leave.status === "Approved" && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleCancel(leave.id)}
                      >
                        Cancel
                      </button>
                    )}
                    {isFuture && leave.status === "Applied" && (
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleWithdraw(leave.id)}
                      >
                        Withdraw
                      </button>
                    )}
                    
                    
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveHistory;
