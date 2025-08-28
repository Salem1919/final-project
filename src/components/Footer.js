import React, { useState } from "react";

function Footer() {
  const [showLinks, setShowLinks] = useState(false);

  return (
    <footer style={footerStyle}>
      
      <div style={sectionStyle}>
        <h4>Contact Us</h4>
        <p>Email: info@ugcc.uog.edu.gy</p>
        <p>Phone: +592 222 5423</p>
        <p>Address: University of Guyana, Turkeyen Campus</p>
      </div>

      
      <div style={sectionStyle}>
        <h4>Links</h4>
        <button style={buttonStyle} onClick={() => setShowLinks(!showLinks)}>
          Show Links
        </button>
        {showLinks && (
          <ul style={{ marginTop: "10px", paddingLeft: "0", listStyle: "none" }}>
            <li>
              <a href="https://uog.edu.gy" target="_blank" rel="noopener noreferrer">
                University of Guyana
              </a>
            </li>
            <li>
              <a href="https://ugcc.uog.edu.gy" target="_blank" rel="noopener noreferrer">
                UGCC Portal
              </a>
            </li>
          </ul>
        )}
      </div>

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        © 2025 University of Guyana Cybersecurity Club
      </p>
    </footer>
  );
}


const footerStyle = {
  backgroundColor: "#5d7ce2ff",
  color: "#fff",
  padding: "30px",
  display: "flex",
  justifyContent: "space-around",
  flexWrap: "wrap",
};

const sectionStyle = {
  marginBottom: "20px",
  minWidth: "200px",
};

const buttonStyle = {
  backgroundColor: "#f59e0b",
  color: "#fff",
  border: "none",
  padding: "8px 15px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Footer;
