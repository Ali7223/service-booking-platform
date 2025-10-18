import React from "react";

const Footer = () => {
  return (
    <footer style={{ marginTop: "50px", padding: "10px", textAlign: "center", backgroundColor: "#eee" }}>
      &copy; {new Date().getFullYear()} Service Booking Platform
    </footer>
  );
};

export default Footer;

