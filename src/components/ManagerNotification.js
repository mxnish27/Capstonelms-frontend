import React, { useState } from "react";
import "./../style/managerNotification.css";

const ManagerNotifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      empId: "E101",
      name: "John Doe",
      leaveType: "Casual",
      fromDate: "2025-09-05",
      toDate: "2025-09-07",
      status: "Pending",
      remarks: "",
    },
    {
      id: 2,
      empId: "E102",
      name: "Jane Smith",
      leaveType: "Medical",
      fromDate: "2025-09-10",
      toDate: "2025-09-12",
      status: "Pending",
      remarks: "",
    },
  ]);

  const [rejectingId, setRejectingId] = useState(null);
  const [remark, setRemark] = useState("");

  const handleAccept = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "Accepted" } : n))
    );
  };

  const handleRejectClick = (id) => {
    setRejectingId(id);
  };

  const handleRejectSubmit = (id) => {
    if (!remark.trim()) {
      alert("Remarks are required for rejection.");
      return;
    }

    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, status: "Rejected", remarks: remark } : n
      )
    );

    setRejectingId(null);
    setRemark("");
  };

  return (
    <div className="manager-notifications">
      <h2>Leave Notifications</h2>
      {notifications.length === 0 ? (
        <p>No notifications available</p>
      ) : (
        <ul>
          {notifications.map((notif) => (
            <li key={notif.id} className="notification-card">
              <p>
                <strong>{notif.name}</strong> ({notif.empId}) applied for{" "}
                <strong>{notif.leaveType}</strong> leave from {notif.fromDate}{" "}
                to {notif.toDate}
              </p>
              <p>
                Status:{" "}
                <span className={`status ${notif.status.toLowerCase()}`}>
                  {notif.status}
                </span>
              </p>

              {notif.status === "Pending" && (
                <div className="actions">
                  <button
                    className="accept-btn"
                    onClick={() => handleAccept(notif.id)}
                  >
                    Accept
                  </button>
                  <button
                    className="reject-btn"
                    onClick={() => handleRejectClick(notif.id)}
                  >
                    Reject
                  </button>
                </div>
              )}

              {rejectingId === notif.id && notif.status === "Pending" && (
                <div className="reject-form">
                  <textarea
                    placeholder="Enter rejection remarks..."
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                  />
                  <button
                    className="submit-reject-btn"
                    onClick={() => handleRejectSubmit(notif.id)}
                  >
                    Submit
                  </button>
                </div>
              )}

              {notif.status === "Rejected" && notif.remarks && (
                <p className="remarks">Remarks: {notif.remarks}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ManagerNotifications;
