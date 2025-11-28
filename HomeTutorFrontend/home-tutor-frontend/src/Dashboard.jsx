import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");

  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // LOAD SUBJECTS FOR TEACHER & STUDENT
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/subjects/all")
      .then((res) => setSubjects(res.data))
      .catch(() => {});
  }, []);

  const addSubject = () => {
    if (!newSubject.trim()) return;

    axios
      .post("http://localhost:8081/api/subjects/add", {
        email,
        subject: newSubject,
      })
      .then(() => {
        alert("Subject added!");
        setNewSubject("");
        setShowPopup(false);

        axios.get("http://localhost:8081/api/subjects/all")
             .then((res) => setSubjects(res.data));
      });
  };

  return (
    <div className="dash-container">
      <h2>Welcome, {email}</h2>
      <h3>Your Role: {role}</h3>

      {/* ---------------- TEACHER VIEW ---------------- */}
      {role === "TEACHER" && (
        <>
          <button className="add-btn" onClick={() => setShowPopup(true)}>
            + Add Subject
          </button>

          <div className="subject-grid">
            {subjects
              .filter((s) => s.teacherEmail === email)
              .map((sub, i) => (
                <div key={i} className="subject-card">
                  <h4>{sub.subject}</h4>
                </div>
              ))}
          </div>
        </>
      )}

      {/* ---------------- STUDENT VIEW ---------------- */}
      {role === "STUDENT" && (
        <>
          <h3>Available Subjects</h3>
          <div className="subject-grid">
            {subjects.map((sub, i) => (
              <div key={i} className="subject-card student-card">
                <h4>{sub.subject}</h4>
                <p>Teacher: {sub.teacherEmail}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ---------------- POPUP ---------------- */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Add New Subject</h3>
            <input
              type="text"
              placeholder="Enter subject name"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
            />
            <div className="popup-actions">
              <button className="save-btn" onClick={addSubject}>Save</button>
              <button className="cancel-btn" onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
