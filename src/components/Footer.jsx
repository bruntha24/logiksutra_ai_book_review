import React from "react";

const Footer = () => {
  const footerStyle = {
    backgroundColor: "#A0522D", // brown
    color: "#FFF5E1",           // sandal
    textAlign: "center",
    padding: "1.5rem 0",
    marginTop: "40px",
  };

  const linkStyle = {
    color: "#FFF5E1",
    textDecoration: "none",
    margin: "0 0.5rem",
    fontWeight: "500",
    transition: "all 0.3s ease",
  };

  const linkHoverStyle = {
    color: "violet", // lighter accent on hover
  };

  return (
    <footer style={footerStyle}>
      <p>&copy; {new Date().getFullYear()} BookReview. All rights reserved.</p>
      <div>
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={(e) => (e.target.style.color = linkHoverStyle.color)}
          onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={(e) => (e.target.style.color = linkHoverStyle.color)}
          onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
        >
          LinkedIn
        </a>
        <a
          href="mailto:youremail@example.com"
          style={linkStyle}
          onMouseEnter={(e) => (e.target.style.color = linkHoverStyle.color)}
          onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
        >
          Email
        </a>
      </div>
    </footer>
  );
};

export default Footer;
