import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Simple validation check
    if (!user.name || !user.email || !user.password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      await api.post("/users", user);
      setLoading(false);
      navigate("/login");
    } catch (err) {
      setLoading(false);
      console.error("Registration Error:", err);
      setError(
        err.response?.data?.message || "Failed to register. Check backend connection."
      );
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={user.name}
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            value={user.email}
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            value={user.password}
            placeholder="Create Password"
            onChange={handleChange}
            required
          />

          <button className="auth-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;