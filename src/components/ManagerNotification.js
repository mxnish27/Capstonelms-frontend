import React, { useState } from "react";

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

  const statusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-warning text-dark";
      case "accepted":
        return "bg-success text-white";
      case "rejected":
        return "bg-danger text-white";
      default:
        return "bg-secondary text-white";
    }
  };

  return (
    <div className="container my-4" style={{ maxWidth: "700px" }}>
      <h2 className="text-center text-primary mb-4">Leave Notifications</h2>
      {notifications.length === 0 ? (
        <p className="text-center text-muted">No notifications available</p>
      ) : (
        <div className="list-group">
          {notifications.map((notif) => (
            <div key={notif.id} className="list-group-item shadow-sm mb-2 rounded">
              <p className="mb-1">
                <strong>{notif.name}</strong> ({notif.empId}) applied for{" "}
                <strong>{notif.leaveType}</strong> leave from {notif.fromDate} to {notif.toDate}
              </p>
              <p className="mb-2">
                Status: <span className={`badge ${statusBadgeClass(notif.status)}`}>{notif.status}</span>
              </p>

              {notif.status === "Pending" && (
                <div className="d-flex gap-2 mb-2">
                  <button className="btn btn-success btn-sm" onClick={() => handleAccept(notif.id)}>
                    Accept
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleRejectClick(notif.id)}>
                    Reject
                  </button>
                </div>
              )}

              {rejectingId === notif.id && notif.status === "Pending" && (
                <div className="d-flex flex-column gap-2 mb-2">
                  <textarea
                    className="form-control"
                    placeholder="Enter rejection remarks..."
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                    rows={3}
                  />
                  <button className="btn btn-warning btn-sm" onClick={() => handleRejectSubmit(notif.id)}>
                    Submit
                  </button>
                </div>
              )}

              {notif.status === "Rejected" && notif.remarks && (
                <p className="fst-italic text-muted mb-0">Remarks: {notif.remarks}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManagerNotifications;
