import React from "react";

export default function VolunteerCard({ name, role, img }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center">
      <img
        src={img}
        alt={name}
        className="w-20 h-20 rounded-full object-cover mb-3"
      />
      <div className="font-bold text-lg">{name}</div>
      <div className="text-primary font-medium">{role}</div>
    </div>
  );
}
