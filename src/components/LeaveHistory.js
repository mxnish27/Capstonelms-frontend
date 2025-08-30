import React from "react";
import "../style/leavehistory.css";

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
    <div className="leave-history">
      <h2>Leave History</h2>
      <table className="leave-table">
        <thead>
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
                      className="action-btn cancel-btn"
                      onClick={() => handleCancel(leave.id)}
                    >
                      Cancel
                    </button>
                  )}
                  {isFuture && leave.status === "Applied" && (
                    <button
                      className="action-btn withdraw-btn"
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
  );
};

export default LeaveHistory;
