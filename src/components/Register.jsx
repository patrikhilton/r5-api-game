import { useState } from "react";
import "./Auth.css";

function Register({ onRegistered, onGoToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = () => {
    if (username === "" || password === "") {
      setMessage("Please fill in both username and password.");
      return;
    }
    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }
    if (!/[!@#$%^&*?]/.test(password)) {
      setMessage("Password must contain a symbol, like ! or ?");
      return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    setUsername("");
    setPassword("");
    onRegistered();
  };

  return (
    <div className="auth-card">
      <h2>Register</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="main-btn" onClick={handleRegister}>Register</button>
      {message && <p className="auth-message">{message}</p>}
      <p className="switch">
        Already have an account? <button onClick={onGoToLogin}>Log in</button>
      </p>
    </div>
  );
}

export default Register;