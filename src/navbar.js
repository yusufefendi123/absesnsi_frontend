import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#ddd" }}>
      <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
      <Link to="/register" style={{ marginRight: 10 }}>Register</Link>
      <Link to="/absen">Absen</Link> {/* ⬅️ tombol absen */}
    </nav>
  );
}

export default Navbar;
