import React from "react";

export default function EventCard({ title, desc, date }) {
  return (
    <div className="bg-white shadow rounded p-4 mb-4">
      <div className="font-semibold text-lg">{title}</div>
      <div className="text-gray-700 text-sm mb-2">{desc}</div>
      <div className="text-xs text-primary">{date}</div>
    </div>
  );
}
