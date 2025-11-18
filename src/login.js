import React, { useState } from "react";
import axios from "axios";

// SET BASE URL BACKEND
axios.defaults.baseURL = "http://localhost:5000";

function App() {
  const [inputUsername, setInputUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [message, setMessage] = useState("");

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/login", {
        username: inputUsername,
        password,
      });

      console.log("Response backend:", res.data);

      // SIMPAN ke localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token || "dummy_token");

      setLoggedInUser(res.data.user);
      setMessage(res.data.message);
      setPassword("");
    } catch (error) {
      console.error("Error login:", error.response?.data || error.message);
      setMessage("Login gagal, cek username dan password");
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      const res = await axios.post("/api/auth/logout");

      console.log("Logout response:", res.data);

      // HAPUS localStorage
      localStorage.removeItem("user");
      localStorage.removeItem("token");

      setLoggedInUser(null);
      setMessage("Logout berhasil!");
      setInputUsername("");
      setPassword("");
    } catch (error) {
      console.error("Error logout:", error.response?.data || error.message);
      setMessage("Logout gagal");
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
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
      }}
    >
      {!loggedInUser ? (
        <>
          <h2 style={{ textAlign: "center" }}>Login</h2>
          <form onSubmit={handleLogin}>
            <label>
              Username
              <input
                type="text"
                placeholder="Username"
                value={inputUsername}
                onChange={(e) => setInputUsername(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: 8,
                  margin: "8px 0 16px 0",
                  boxSizing: "border-box",
                }}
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
                style={{
                  width: "100%",
                  padding: 8,
                  margin: "8px 0 16px 0",
                  boxSizing: "border-box",
                }}
              />
            </label>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: 10,
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              Login
            </button>
          </form>
        </>
      ) : (
        <>
          <h2 style={{ textAlign: "center" }}>
            Selamat datang, {loggedInUser.username}!
          </h2>
          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            Role: {loggedInUser.role}
          </p>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: 10,
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            Logout
          </button>
        </>
      )}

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

export default App;
