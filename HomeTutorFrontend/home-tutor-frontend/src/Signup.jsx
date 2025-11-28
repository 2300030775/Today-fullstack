import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "STUDENT",

    // TEACHER FIELDS
    firstName: "",
    lastName: "",
    age: "",
    specialization: "",
    bio: "",

    // STUDENT FIELDS
    studentFirstName: "",
    studentLastName: "",
    studentAge: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8081/api/auth/signup",
        form
      );

      const { message, error } = res.data;

      if (error) {
        alert(error);
        return;
      }

      if (message === "Signup successful!") {
        alert("Account created successfully!");
        navigate("/login");
      } else {
        alert(message || "Unknown signup response");
      }
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      alert("Signup failed. Check backend / Network tab.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {/* Select Role */}
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="ADMIN">Admin</option>
            <option value="TEACHER">Teacher</option>
            <option value="STUDENT">Student</option>
          </select>

          {/* TEACHER FIELDS */}
          {form.role === "TEACHER" && (
            <>
              <h3 className="section-title">Teacher Details</h3>

              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="age"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="specialization"
                placeholder="Subject You Teach (e.g., Math, Java)"
                value={form.specialization}
                onChange={handleChange}
                required
              />

              <textarea
                name="bio"
                placeholder="Short Bio"
                value={form.bio}
                onChange={handleChange}
                required
              />
            </>
          )}

          {/* STUDENT FIELDS */}
          {form.role === "STUDENT" && (
            <>
              <h3 className="section-title">Student Details</h3>

              <input
                type="text"
                name="studentFirstName"
                placeholder="First Name"
                value={form.studentFirstName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="studentLastName"
                placeholder="Last Name"
                value={form.studentLastName}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="studentAge"
                placeholder="Age"
                value={form.studentAge}
                onChange={handleChange}
                required
              />
            </>
          )}

          <button type="submit" className="auth-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
