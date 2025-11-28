import React, { useState, useEffect } from "react";
import axios from "axios";
import "./TeacherPanel.css";

function TeacherPanel() {
  const email = localStorage.getItem("email");

  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [slot, setSlot] = useState({
    id: null,
    userEmail: email,
    subject: "",
    startTime: "",
    endTime: "",
    description: "",
  });

  const [mySlots, setMySlots] = useState([]);

  const fetchSlots = () => {
    axios
      .get("http://localhost:8081/api/slot/teacher", { params: { email } })
      .then((res) => setMySlots(res.data))
      .catch(() => setMySlots([]));
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = editMode
      ? "http://localhost:8081/api/slot/update"
      : "http://localhost:8081/api/slot/add";

    axios
      .post(url, slot)
      .then(() => {
        alert(editMode ? "Slot updated!" : "Slot added!");
        setShowForm(false);
        setEditMode(false);
        fetchSlots();

        setSlot({
          id: null,
          userEmail: email,
          subject: "",
          startTime: "",
          endTime: "",
          description: "",
        });
      })
      .catch(() => alert("Error saving slot"));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure?")) return;

    axios
      .delete(`http://localhost:8081/api/slot/delete/${id}`)
      .then(() => {
        fetchSlots();
      })
      .catch(() => alert("Error deleting slot"));
  };

  const handleEdit = (s) => {
    setSlot({
      id: s.id,
      userEmail: email,
      subject: s.subject,
      startTime: s.startTime,
      endTime: s.endTime,
      description: s.description,
    });

    setShowForm(true);
    setEditMode(true);
  };

  return (
    <div className="teacher-page">
      <h1 className="teacher-title">Teacher Dashboard</h1>

      {!showForm && (
        <button className="add-slot-btn" onClick={() => setShowForm(true)}>
          + Add Slot
        </button>
      )}

      {showForm && (
        <form className="slot-form" onSubmit={handleSubmit}>
          <h2>{editMode ? "Edit Slot" : "Add Teaching Slot"}</h2>

          <input
            type="text"
            placeholder="Subject"
            value={slot.subject}
            onChange={(e) => setSlot({ ...slot, subject: e.target.value })}
            required
          />

          <label>Start Time</label>
          <input
            type="datetime-local"
            value={slot.startTime}
            onChange={(e) => setSlot({ ...slot, startTime: e.target.value })}
            required
          />

          <label>End Time</label>
          <input
            type="datetime-local"
            value={slot.endTime}
            onChange={(e) => setSlot({ ...slot, endTime: e.target.value })}
            required
          />

          <textarea
            placeholder="Description"
            value={slot.description}
            onChange={(e) =>
              setSlot({ ...slot, description: e.target.value })
            }
            required
          />

          <button type="submit" className="submit-btn">
            {editMode ? "Update Slot" : "Save Slot"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setShowForm(false);
              setEditMode(false);
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <h2 className="teacher-subtitle">Your Slots</h2>

      <div className="slot-grid">
        {mySlots.length === 0 && <p>No slots added yet.</p>}

        {mySlots.map((s) => (
          <div key={s.id} className="slot-card">
            {/* Header Row */}
            <div className="slot-header">
              <h3>{s.subject}</h3>

              <div className="slot-actions">
                <button className="edit-btn" onClick={() => handleEdit(s)}>
                  ✏️
                </button>
                <button className="delete-btn" onClick={() => handleDelete(s.id)}>
                  🗑️
                </button>
              </div>
            </div>

            <p><strong>Start:</strong> {s.startTime.replace("T", " ")}</p>
            <p><strong>End:</strong> {s.endTime.replace("T", " ")}</p>

            <p style={{ marginTop: "10px" }}>
              <strong>Description:</strong> {s.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeacherPanel;
