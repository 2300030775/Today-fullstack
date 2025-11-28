import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Profile.css";

export default function Profile() {
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");

  // LOAD USER IMAGE
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/user/profile-image", {
        params: { email },
      })
      .then((res) => {
        if (res.data.image) {
          setImage(res.data.image);
          setPreview(res.data.image);
        }
      });
  }, [email]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);

      axios
        .post("http://localhost:8081/api/user/upload-profile", {
          email,
          image: reader.result,
        })
        .then(() => alert("Profile updated!"));
    };

    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        
        <div className="profile-card-left">
          <label className="avatar-xl">
            {preview ? (
              <img src={preview} alt="profile" className="profile-img" />
            ) : (
              email.charAt(0).toUpperCase()
            )}
            <input type="file" onChange={handleUpload} className="hidden-input" />
          </label>
        </div>

        <div className="profile-card-right">
          <h2>{email}</h2>
          <p className="role-pill">{role}</p>

          <div className="profile-buttons">
            <button className="btn btn-primary">Edit Profile</button>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>

          <div className="profile-info">
            <h4>About</h4>
            <p>Add your details soon.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
