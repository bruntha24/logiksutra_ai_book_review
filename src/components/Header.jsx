import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { FaHome, FaBook, FaSignInAlt, FaUserPlus, FaSignOutAlt } from "react-icons/fa";
import Logo from "../assets/logo.jpg";

const Header = () => {
  const { user, logout } = useContext(AuthContext) || {};
  const navigate = useNavigate();

  const handleLogout = () => {
    logout?.();
    navigate("/login");
  };

  const linkStyle = {
    margin: "0 12px",
    color: "#FFF5E1",
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s",
  };

  const buttonStyle = {
    marginLeft: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    background: "transparent",
    border: "1px solid #FFF5E1",
    color: "#FFF5E1",
    padding: "6px 14px",
    borderRadius: "6px",
    fontWeight: "500",
    transition: "all 0.3s",
  };

  return (
    <header
      style={{
        height: "70px",
        padding: "0 30px",
        backgroundColor: "#A0522D",
        color: "#FFF5E1",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 3px 6px rgba(0,0,0,0.25)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo + Title */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={Logo}
          alt="Logo"
          style={{ width: "42px", height: "42px", borderRadius: "50%", marginRight: "10px" }}
        />
        <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "600" }}>
          <Link to="/" style={{ color: "#FFF5E1", textDecoration: "none" }}>
            BookReview
          </Link>
        </h2>
      </div>

      {/* Navigation */}
      <nav style={{ display: "flex", alignItems: "center" }}>
        <Link
          to="/"
          style={linkStyle}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#FFD39B")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#FFF5E1")}
        >
          <FaHome style={{ marginRight: "6px" }} /> Home
        </Link>

        {user ? (
          <>
            <Link
              to="/add-book"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFD39B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#FFF5E1")}
            >
              <FaBook style={{ marginRight: "6px" }} /> Add Book
            </Link>
            <button
              onClick={handleLogout}
              style={buttonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#FFF5E1";
                e.currentTarget.style.color = "#A0522D";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#FFF5E1";
              }}
            >
              <FaSignOutAlt style={{ marginRight: "6px" }} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFD39B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#FFF5E1")}
            >
              <FaSignInAlt style={{ marginRight: "6px" }} /> Login
            </Link>
            <Link
              to="/signup"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFD39B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#FFF5E1")}
            >
              <FaUserPlus style={{ marginRight: "6px" }} /> Signup
            </Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
