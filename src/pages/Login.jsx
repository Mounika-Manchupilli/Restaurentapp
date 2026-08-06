import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      
      // Query json-server for matching user
      const response = await api.get(`/users?email=${email}&password=${password}`);

      setLoading(false);

      if (response.data.length > 0) {
        // Save logged-in user details to localStorage
        localStorage.setItem("user", JSON.stringify(response.data[0]));
        
        // Navigate to restaurants dashboard
        navigate("/restaurants");
        window.location.reload(); 
      } else {
        setError("Invalid Email or Password");
      }
    } catch (err) {
      setLoading(false);
      console.error("Login Error:", err);
      setError("Cannot connect to backend server. Make sure json-server is running.");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="auth-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;