import React, { useState } from "react";

const BookingForm = ({ service, onConfirm }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm({ name, date, time }); // send booking data to context
  };

  return (
  <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
    <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
    <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
    <button type="submit">Confirm Booking</button>
  </form>
  );
};

export default BookingForm;


