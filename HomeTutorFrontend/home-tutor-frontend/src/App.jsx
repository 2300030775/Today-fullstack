import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Footer from "./Footer";
import HomePage from "./HomePage";
import Signup from "./Signup";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Navbar from "./Navbar";
import Profile from "./Profile";

// NEW PAGES
import StudentCourses from "./StudentCourses";
import TeacherPanel from "./TeacherPanel";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div
        className="main-content"
        style={{ padding: 24, minHeight: "calc(100vh - 72px)" }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />

          {/* ⭐ NEW ROUTES */}
          <Route path="/student-courses" element={<StudentCourses />} />
          <Route path="/teacher-panel" element={<TeacherPanel />} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
