import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container">
      <main>
        <h2>Welcome to the Service Booking Platform</h2>
        <p>Book your favorite services quickly and easily!</p>
        <Link to="/services"><button>Book a Service</button></Link>
      </main>
    </div>
  );
};

export default Home;
