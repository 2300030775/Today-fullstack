import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StudentBookingHistory.css";

function StudentBookingHistory() {
  const [bookings, setBookings] = useState([]);
  const studentEmail = localStorage.getItem("email"); // assuming you store login email

  useEffect(() => {
    if (!studentEmail) return;

    axios
      .get("http://localhost:8081/api/bookings/student", {
        params: { email: studentEmail },
      })
      .then((res) => setBookings(res.data))
      .catch(() => setBookings([]));
  }, [studentEmail]);

  return (
    <div className="booking-history-page">
      <h1>Your Bookings</h1>

      {bookings.length === 0 && (
        <p>No bookings found.</p>
      )}

      <div className="booking-list">
        {bookings.map((b) => (
          <div className="booking-card" key={b.id}>
            <h3>{b.subjectName}</h3>
            <p><strong>Teacher:</strong> {b.teacherName}</p>
            <p><strong>Date:</strong> {b.date}</p>
            <p><strong>Time:</strong> {b.time}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    b.status === "APPROVED"
                      ? "green"
                      : b.status === "REJECTED"
                      ? "red"
                      : "orange",
                  fontWeight: "bold",
                }}
              >
                {b.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentBookingHistory;
