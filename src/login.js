import React, { useState } from "react";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";

function Login() {
  const [inputUsername, setInputUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/login", {
        username: inputUsername,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token || "dummy_token");

      setLoggedInUser(res.data.user);
      setMessage(res.data.message);
      setPassword("");
    } catch (error) {
      setMessage("Login gagal, cek username dan password");
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setLoggedInUser(null);
  };

  return (
    <div style={{ maxWidth: 350, margin: "40px auto", padding: 20 }}>
      {!loggedInUser ? (
        <>
          <h2 style={{ textAlign: "center" }}>Login</h2>
          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              type="text"
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>
        </>
      ) : (
        <>
          <h2>Selamat datang, {loggedInUser.username}</h2>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
