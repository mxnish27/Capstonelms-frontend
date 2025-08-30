import React, { useEffect, useState } from "react";
import "../style/getemployee.css";

const GetEmployee = ({ employeeId }) => {
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const dummyEmployees = [
      {
        id: 1,
        name: "Satyam Kumar",
        email: "satyam@example.com",
        role: "Employee",
        department: "IT",
        joiningDate: "2023-08-01",
      },
      {
        id: 2,
        name: "Anita Sharma",
        email: "anita@example.com",
        role: "Manager",
        department: "HR",
        joiningDate: "2021-05-20",
      },
    ];

    const foundEmployee =
      dummyEmployees.find((emp) => emp.id === employeeId) || dummyEmployees[0];
    setEmployee(foundEmployee);
  }, [employeeId]);

  if (!employee) return <p>Loading employee details...</p>;

  return (
    <div className="employee-card">
      <h2>Employee Profile</h2>
      <div className="employee-details">
        <p>
          <strong>Name:</strong> {employee.name}
        </p>
        <p>
          <strong>Email:</strong> {employee.email}
        </p>
        <p>
          <strong>Role:</strong> {employee.role}
        </p>
        <p>
          <strong>Department:</strong> {employee.department}
        </p>
        <p>
          <strong>Joining Date:</strong> {employee.joiningDate}
        </p>
      </div>
    </div>
  );
};

export default GetEmployee;
