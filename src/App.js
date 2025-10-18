import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BookingProvider } from "./context/BookingContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Admin from "./pages/Admin";
import Confirmation from "./pages/Confirmation";

function App() {
  return (
    <BookingProvider>
      <Router>
        <Header />
        <div style={{ padding: "20px", minHeight: "80vh" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/confirmation" element={<Confirmation />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </BookingProvider>
  );
}

export default App;


