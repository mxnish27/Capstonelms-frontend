import React, { useState } from "react";
import "../style/applyleave.css";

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
    console.log("Leave Applied:", formData);
    alert(
      `Leave Applied:\nFrom: ${formData.fromDate}\nTo: ${formData.toDate}\nType: ${formData.leaveType}`
    );
  };

  return (
    <div className="applyleave-container">
      <h2>Apply Leave</h2>
      <form className="applyleave-form" onSubmit={handleSubmit}>
        <label>From Date</label>
        <input
          type="date"
          name="fromDate"
          value={formData.fromDate}
          onChange={handleChange}
          min={today}
          required
        />

        <label>To Date</label>
        <input
          type="date"
          name="toDate"
          value={formData.toDate}
          onChange={handleChange}
          min={formData.fromDate || today}
          required
        />

        <label>Leave Type</label>
        <select
          name="leaveType"
          value={formData.leaveType}
          onChange={handleChange}
        >
          <option value="Casual">Casual</option>
          <option value="Medical">Medical</option>
        </select>

        <button type="submit">Apply</button>
      </form>
    </div>
  );
};

export default ApplyLeave;
