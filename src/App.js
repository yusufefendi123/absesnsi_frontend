import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./navbar";
import Login from "./login";
import Register from "./register";
import Absen from "./absen";

import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Router>
      <Navbar />

      <div style={{ padding: 20 }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* PROTEKSI HALAMAN ABSEN */}
          <Route
            path="/absen"
            element={
              <ProtectedRoute>
                <Absen />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
