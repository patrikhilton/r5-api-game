import { useState } from "react";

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
        <div>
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
            <button onClick={handleLogin}>Log in</button>
            {message && <p>{message}</p>}
            <p>
  No account? <button onClick={onGoToRegister}>Register</button>
</p>
        </div>
    );
}

export default Login;