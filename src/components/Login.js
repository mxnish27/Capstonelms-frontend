import React, { useState } from "react";

const Login = () => {
  const [form, setForm] = useState({ empId: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple validation with pop-up alerts
    if (!form.empId.trim()) {
      alert("Employee ID is required!");
      return;
    }

    if (!form.password.trim()) {
      alert("Password is required!");
      return;
    }

    // Dummy login check
    if (form.empId !== "admin" || form.password !== "1234") {
      alert("Invalid Employee ID or Password!");
      return;
    }

    alert(`Login successful! Welcome ${form.empId}`);
    console.log("Logged in with:", form);

    // Reset form
    setForm({ empId: "", password: "" });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <form className="p-4 border rounded" style={{ width: "300px" }} onSubmit={handleLogin}>
        <h3 className="text-center mb-3">Login</h3>

        <div className="mb-3">
          <input
            type="text"
            name="empId"
            value={form.empId}
            onChange={handleChange}
            placeholder="Employee ID"
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="form-control"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
