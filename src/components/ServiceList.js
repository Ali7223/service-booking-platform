import React from "react";

const services = [
  { id: 1, name: "Haircut", duration: 30, price: 20 },
  { id: 2, name: "Manicure", duration: 45, price: 25 },
  { id: 3, name: "Massage", duration: 60, price: 50 },
];

const ServiceList = ({ onSelect }) => {
  return (
    <ul>
      {services.map((service) => (
        <li key={service.id}>
          <span>{service.name} - {service.duration} mins - ${service.price}</span>
          <button onClick={() => onSelect(service)}>Book</button>
        </li>
      ))}
    </ul>
  );
};

export default ServiceList;

