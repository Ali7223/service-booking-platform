import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ServiceList from "../components/ServiceList";
import BookingForm from "../components/BookingForm";
import { BookingContext } from "../context/BookingContext";

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const { addBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  const handleSelectService = (service) => setSelectedService(service);

  const handleConfirmBooking = (bookingData) => {
    addBooking({ ...bookingData, service: selectedService.name });
    setSelectedService(null);
    navigate("/confirmation");
  };

  return (
    <div className="container">
      <h1>Book a Service</h1>
      {!selectedService ? (
        <ServiceList onSelect={handleSelectService} />
      ) : (
        <BookingForm service={selectedService} onConfirm={handleConfirmBooking} />
      )}
    </div>
  );
};

export default Services;



