import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: 200,
      height: "100vh",
      backgroundColor: "#343a40",
      color: "white",
      padding: 20,
      boxSizing: "border-box",
    }}>
      <h3 style={{ color: "#fff", marginBottom: 20 }}>Menu</h3>
      <nav style={{ display: "flex", flexDirection: "column" }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/login" style={linkStyle}>Login</Link>
        <Link to="/register" style={linkStyle}>Register</Link>
        <Link to="/absen" style={linkStyle}>Absen</Link>
        <Link to="/upload" style={linkStyle}>Upload File</Link>
      </nav>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "10px 0",
  borderBottom: "1px solid #495057",
};

export default Sidebar;
