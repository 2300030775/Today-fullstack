import React, { useEffect, useState } from "react";
import axios from "axios";
import "./HomePage.css";

function HomePage() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8081/api/subjects/all")
      .then((res) => setSubjects(res.data));
  }, []);

  return (
    <div className="homepage-container">

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>Welcome to Tutor Platform</h1>
          <p>Find tutors, learn subjects, schedule classes</p>
        </div>
      </div>

      {/* SUBJECT LIST */}
      <div className="subjects-section">
        <h2>Available Subjects</h2>

        <div className="subjects-grid">
          {subjects.length === 0 && (
            <p className="no-subjects">No subjects available</p>
          )}

          {subjects.map((s, i) => (
            <div className="subject-card" key={i}>
              <h3>{s.subject}</h3>
              <p>Teacher: {s.teacherEmail}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default HomePage;
