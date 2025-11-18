import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./navbar";
import Login from "./login";
import Register from "./register";
import Absen from "./absen";

import ProtectedRoute from "./ProtectedRoute";

function Home() {
  return (
    <div>
      <h1>Absen Sekarang</h1>
      <p>Selamat datang di aplikasi absen.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />

      <div style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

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
