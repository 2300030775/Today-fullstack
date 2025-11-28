import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSignoutPopup, setShowSignoutPopup] = useState(false);

  const [profileImage, setProfileImage] = useState(null);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const email = localStorage.getItem("email");
    if (email) {
      setUserEmail(email);

      axios
        .get("http://localhost:8081/api/user/profile-image", {
          params: { email },
        })
        .then((res) => {
          if (res.data.image) setProfileImage(res.data.image);
        })
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  const logout = () => {
    localStorage.clear();
    setShowSignoutPopup(true);
    navigate("/");
  };

  const goProfile = () => {
    setShowDropdown(false);
    navigate("/profile");
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <h3 className="logo">
            <Link to="/" className="logo-link">
              Tutor
            </Link>
          </h3>

          {/* Student / Teacher links */}
          <div className="extra-links">
            <Link to="/student-courses">Student</Link>
            <Link to="/teacher-panel">Teacher</Link>
          </div>
        </div>

        <div className="nav-right">
          <div className="links">
            <Link to="/">Home</Link>
            {!userEmail && <Link to="/signup">Signup</Link>}
            {!userEmail && <Link to="/login">Login</Link>}
          </div>

          {userEmail && (
            <div
              className="profile-wrapper"
              ref={dropdownRef}
              onClick={(e) => {
                e.stopPropagation();
                setShowDropdown((prev) => !prev);
              }}
              role="button"
              tabIndex={0}
            >
              <div className="profile-circle">
                {profileImage ? (
                  <img src={profileImage} alt="pfp" className="nav-profile-img" />
                ) : (
                  userEmail.charAt(0).toUpperCase()
                )}
              </div>

              <div className={`profile-dropdown ${showDropdown ? "open" : ""}`}>
                <div className="profile-header">
                  <div className="avatar-large">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="pfp"
                        className="dropdown-profile-img"
                      />
                    ) : (
                      userEmail.charAt(0).toUpperCase()
                    )}
                  </div>

                  <div className="profile-meta">
                    <div className="profile-email">{userEmail}</div>
                    <div className="profile-role">
                      {localStorage.getItem("role") || "STUDENT"}
                    </div>
                  </div>
                </div>

                <div className="profile-actions">
                  <button className="profile-action" onClick={goProfile}>
                    Profile
                  </button>
                  <button
                    className="profile-action"
                    onClick={() => navigate("/dashboard")}
                  >
                    Dashboard
                  </button>
                  <button
                    className="profile-action logout-btn"
                    onClick={logout}
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* SIGN OUT POPUP */}
      {showSignoutPopup && (
        <div className="signout-modal-overlay">
          <div className="signout-modal">
            <h2>You have been signed out</h2>
            <p>Select an option to continue</p>

            <div className="signout-buttons">
              <button
                className="modal-login-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="modal-signup-btn"
                onClick={() => navigate("/signup")}
              >
                Signup
              </button>
            </div>

            <button
              className="modal-close-x"
              onClick={() => setShowSignoutPopup(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
