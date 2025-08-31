import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const ApplyLeave = () => {
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    fromDate: "",
    toDate: "",
    leaveType: "Casual",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.toDate < formData.fromDate) {
      alert("Error: To Date cannot be earlier than From Date.");
      return;
    }

    alert(
      `Leave Applied Successfully!\n\nFrom: ${formData.fromDate}\nTo: ${formData.toDate}\nType: ${formData.leaveType}`
    );

    setFormData({ fromDate: "", toDate: "", leaveType: "Casual" });
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <div className="card shadow-sm w-100" style={{ maxWidth: "400px" }}>
        <div className="card-body">
          <h3 className="card-title text-center mb-4">Apply Leave</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="fromDate" className="form-label">
                From Date
              </label>
              <input
                type="date"
                id="fromDate"
                name="fromDate"
                className="form-control"
                value={formData.fromDate}
                onChange={handleChange}
                min={today}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="toDate" className="form-label">
                To Date
              </label>
              <input
                type="date"
                id="toDate"
                name="toDate"
                className="form-control"
                value={formData.toDate}
                onChange={handleChange}
                min={formData.fromDate || today}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="leaveType" className="form-label">
                Leave Type
              </label>
              <select
                id="leaveType"
                name="leaveType"
                className="form-select"
                value={formData.leaveType}
                onChange={handleChange}
              >
                <option value="Casual">Casual</option>
                <option value="Medical">Medical</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Apply
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;
