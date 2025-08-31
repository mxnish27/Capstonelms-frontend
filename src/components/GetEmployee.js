import React, { useEffect, useState } from "react";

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
    <div className="card mx-auto my-4" style={{ maxWidth: "500px" }}>
      <div className="card-header text-center text-primary">
        <h4>Employee Profile</h4>
      </div>
      <div className="card-body">
        <p className="mb-2">
          <strong>Name:</strong> {employee.name}
        </p>
        <p className="mb-2">
          <strong>Email:</strong> {employee.email}
        </p>
        <p className="mb-2">
          <strong>Role:</strong> {employee.role}
        </p>
        <p className="mb-2">
          <strong>Department:</strong> {employee.department}
        </p>
        <p className="mb-2">
          <strong>Joining Date:</strong> {employee.joiningDate}
        </p>
      </div>
    </div>
  );
};

export default GetEmployee;
