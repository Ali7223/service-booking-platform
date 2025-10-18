
import React from "react";
import { Link } from "react-router-dom";

const Confirmation = () => {
  return (
    <div className="container">
      <h1>Booking Confirmed!</h1>
      <p>Thank you for booking your service. We look forward to seeing you!</p>
      <Link to="/services"><button>Book Another Service</button></Link>
      <Link to="/"><button style={{ marginLeft: "10px" }}>Home</button></Link>
    </div>
  );
};

export default Confirmation;
