import React, { useState } from "react";
import "../style/addemployee.css";

const AddEmployee = () => {
  const [formData, setFormData] = useState({
    empId: "",
    firstName: "",
    lastName: "",
    job: "",
    managerId: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Employee Data:", formData);
    // later: API call here
  };

  return (
    <div className="add-employee-container">
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit} className="employee-form">
        <label>
          Employee ID
          <input
            type="text"
            name="empId"
            value={formData.empId}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          First Name
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Last Name
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
        </label>

        <label>
          Job
          <input
            type="text"
            name="job"
            value={formData.job}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Manager ID
          <input
            type="text"
            name="managerId"
            value={formData.managerId}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
};

export default AddEmployee;
