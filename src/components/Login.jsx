import { useState } from "react";
import "./Auth.css"; 

function Login({ onLogin, onGoToRegister }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = () => {
        const savedUsername = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        if (username === savedUsername && password === savedPassword) {
            setMessage("Login successful!");
        } else {
            setMessage("Wrong username or password.");
        }
    };

    return (
        <div className="auth-card">
            <h2>Log in</h2>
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
            <button className="main-btn" onClick={handleLogin}>Log in</button>   {/* ← CHANGE 3 */}
      {message && <p className="auth-message">{message}</p>}               {/* ← CHANGE 4 */}
      <p className="switch">
  No account? <button onClick={onGoToRegister}>Register</button>
</p>
        </div>
    );
}

export default Login;