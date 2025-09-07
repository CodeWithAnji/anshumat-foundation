import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-6xl font-bold font-serif text-primary mb-4">404</h1>
      <p className="text-xl text-gray-700 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link
        className="bg-primary text-white px-4 py-2 rounded font-semibold"
        to="/"
      >
        Go Home
      </Link>
    </div>
  );
}
