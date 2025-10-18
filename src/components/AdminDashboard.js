import React, { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

const AdminDashboard = () => {
  const { bookings } = useContext(BookingContext);

  return (
    <div className="container">
      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        <ul>
          {bookings.map((b, index) => (
            <li key={index}>
              {b.name} booked {b.service} on {b.date} at {b.time}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminDashboard;


