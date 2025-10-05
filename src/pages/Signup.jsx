import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import BackgroundImg from "../assets/book5.jpg"; // Same background

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/signup", { name, email, password });
      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  // Inline styles
  const containerStyle = {
    minHeight: "100vh",
    width: "80vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `url(${BackgroundImg})`,
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    padding: "2rem",
  };

  const boxStyle = {
    width: "80vw",
    maxWidth: "500px",
    padding: "2rem",
    borderRadius: "10px",
    backgroundColor: "rgba(210,180,140,0.85)", // brown/sandal
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.5rem",
    marginBottom: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    backgroundColor: "#B97A57",
    color: "white",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>
          Signup
        </h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            required
          />
          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#A36A46")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#B97A57")}
          >
            Signup
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
