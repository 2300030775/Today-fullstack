import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TeacherBookings.css";

function TeacherBookings() {
  const [bookings, setBookings] = useState([]);
  const teacherEmail = localStorage.getItem("email"); // teacher login email

  useEffect(() => {
    if (!teacherEmail) return;

    axios
      .get("http://localhost:8081/api/bookings/teacher", {
        params: { email: teacherEmail },
      })
      .then((res) => setBookings(res.data))
      .catch(() => setBookings([]));
  }, [teacherEmail]);

  const approveBooking = (id) => {
    axios
      .post(`http://localhost:8081/api/bookings/approve/${id}`)
      .then(() => {
        setBookings((prev) =>
          prev.map((b) =>
            b.id === id ? { ...b, status: "APPROVED" } : b
          )
        );
      });
  };

  const rejectBooking = (id) => {
    axios
      .post(`http://localhost:8081/api/bookings/reject/${id}`)
      .then(() => {
        setBookings((prev) =>
          prev.map((b) =>
            b.id === id ? { ...b, status: "REJECTED" } : b
          )
        );
      });
  };

  return (
    <div className="teacher-bookings-page">
      <h1>Booking Requests</h1>

      {bookings.length === 0 && <p>No booking requests.</p>}

      <div className="booking-list">
        {bookings.map((b) => (
          <div className="booking-card" key={b.id}>
            <h3>{b.studentName}</h3>
            <p><strong>Subject:</strong> {b.subjectName}</p>
            <p><strong>Date:</strong> {b.date}</p>
            <p><strong>Time:</strong> {b.time}</p>
            <p><strong>Status:</strong> {b.status}</p>

            <div className="btn-row">
              <button
                className="approve-btn"
                onClick={() => approveBooking(b.id)}
                disabled={b.status !== "PENDING"}
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => rejectBooking(b.id)}
                disabled={b.status !== "PENDING"}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeacherBookings;
