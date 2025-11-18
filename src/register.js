import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role user
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // Cek data yang akan dikirim
    console.log("Data register dikirim:", { username, password, role });

    try {
      // Kirim data ke API backend
      const res = await axios.post("/api/auth/register", {
        username,
        password,
        role,
      });

      // Tampilkan response dari backend di console
      console.log("Response dari backend:", res.data);

      // Set pesan sukses dan reset form
      setMessage(res.data.message || "Registrasi berhasil!");
      setUsername("");
      setPassword("");
      setRole("user");
    } catch (error) {
      // Jika gagal, tampilkan error di console dan di UI
      console.error("Error saat register:", error.response || error.message);
      setMessage(error.response?.data?.message || "Registrasi gagal");
    }
  };

  return (
    <div
      style={{
        maxWidth: 350,
        margin: "40px auto",
        padding: 20,
        border: "1px solid #ccc",
        borderRadius: 8,
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Register</h2>

      <form onSubmit={handleRegister}>
        <label>
          Username
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: "100%", padding: 8, margin: "8px 0 16px 0", boxSizing: "border-box" }}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8, margin: "8px 0 16px 0", boxSizing: "border-box" }}
          />
        </label>

        <label>
          Role
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ width: "100%", padding: 8, margin: "8px 0 16px 0", boxSizing: "border-box" }}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
          </select>
        </label>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Register
        </button>
      </form>

      {message && (
        <p
          style={{
            marginTop: 20,
            padding: 10,
            backgroundColor: "#e2e3e5",
            borderRadius: 4,
            textAlign: "center",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default Register;
