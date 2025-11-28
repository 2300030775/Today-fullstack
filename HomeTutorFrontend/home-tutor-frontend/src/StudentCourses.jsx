import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StudentCourses.css";

function StudentCourses() {
  const [subjects, setSubjects] = useState([]);
  const [slots, setSlots] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);

  // 🔹 Booking form states
  const [studentName, setStudentName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  // 🔹 NEW: Booking status state
  const [status, setStatus] = useState("");

  // Load subjects
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/slot/subjects")
      .then((res) => setSubjects(res.data))
      .catch(() => setSubjects([]));
  }, []);

  // Load slots by subject
  const viewTeachers = (subject) => {
    setSelectedSubject(subject);

    axios
      .get("http://localhost:8081/api/slot/subject", {
        params: { subject },
      })
      .then((res) => setSlots(res.data))
      .catch(() => setSlots([]));
  };

  // 🔹 Booking API call
  const bookSlot = () => {
    if (!studentName || !date || !time) {
      setMessage("Please fill all fields!");
      return;
    }

    const booking = {
      studentName: studentName,
      subjectName: selectedSubject,
      teacherName:
        slots.length > 0
          ? slots[0].teacherFirstName + " " + slots[0].teacherLastName
          : "",
      date: date,
      time: time,
    };

    axios
      .post("http://localhost:8081/api/bookings/add", booking)
      .then((res) => {
        setMessage("Booking Successful!");
        setStatus(res.data.status); // NEW: Show booking status from backend
      })
      .catch(() => setMessage("Booking Failed!"));
  };

  return (
    <div className="courses-page">
      <h1 className="course-title">Available Subjects</h1>

      {/* SUBJECT LIST */}
      <div className="course-grid">
        {subjects.map((sub, i) => (
          <div key={i} className="course-card">
            <h2>{sub}</h2>
            <button className="course-btn" onClick={() => viewTeachers(sub)}>
              View Teachers
            </button>
          </div>
        ))}
      </div>

      {/* TEACHER DETAILS + BOOKING FORM */}
      {selectedSubject && (
        <div className="teacher-slot-popup">
          <h2>Teachers for {selectedSubject}</h2>

          {slots.length === 0 && <p>No teachers or slots available</p>}

          {slots.map((s) => (
            <div key={s.id} className="slot-display">
              <h3>{s.teacherFirstName + " " + s.teacherLastName}</h3>
              <p>
                <strong>Start:</strong> {s.startTime.replace("T", " ")}
              </p>
              <p>
                <strong>End:</strong> {s.endTime.replace("T", " ")}
              </p>
              <p>{s.description}</p>
            </div>
          ))}

          {/* BOOKING FORM */}
          <div className="booking-box">
            <h3>Book a Slot</h3>

            <input
              type="text"
              placeholder="Enter your name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <button onClick={bookSlot} className="course-btn">
              Book Slot
            </button>

            {/* Booking Message */}
            {message && (
              <p className="message-text" style={{ marginTop: "10px" }}>
                {message}
              </p>
            )}

            {/* Booking Status */}
            {status && (
              <p style={{ fontWeight: "bold", marginTop: "5px" }}>
                Status: {status}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentCourses;
