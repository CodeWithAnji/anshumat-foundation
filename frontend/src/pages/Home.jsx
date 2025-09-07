import React from "react";
import { Link } from "react-router-dom";
// Import volunteer and event cards as needed

export default function Home() {
  return (
    <div className="pt-6">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-100 to-gray-200 py-12 md:py-24">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 text-center md:text-left px-6">
            <h1 className="text-3xl md:text-5xl font-bold font-serif mb-4 text-black">
              Educate. Empower.
            </h1>
            <p className="mb-6 text-lg text-gray-700 font-medium">
              We are a not-for-profit organization empowering lives through
              education, digital literacy, skill building, and sustainable
              programs across India.
            </p>
            <Link
              to="/donate"
              className="bg-primary text-white font-bold px-6 py-3 rounded-lg transition-all hover:bg-black"
            >
              DONATE NOW
            </Link>
          </div>
          {/* You can add illustration/image here if needed */}
        </div>
      </section>
      {/* Features */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 my-8 px-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg">Educate.</h3>
          <p className="text-gray-700 my-2">
            Bringing practical learning and knowledge truly accessible.
          </p>
          <Link
            to="/causes"
            className="text-primary font-medium hover:underline"
          >
            Support a Project
          </Link>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg">Employ.</h3>
          <p className="text-gray-700 my-2">
            Training people in real tools, guiding them smarter, and with
            purpose.
          </p>
          <Link
            to="/causes"
            className="text-primary font-medium hover:underline"
          >
            Sponsor a Training
          </Link>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg">Empower.</h3>
          <p className="text-gray-700 my-2">
            Guiding participants to sustainable independence.
          </p>
          <Link
            to="/causes"
            className="text-primary font-medium hover:underline"
          >
            Empower Now
          </Link>
        </div>
        <div className="bg-primary text-white rounded-lg shadow p-6 flex flex-col items-center justify-center">
          <div className="font-bold text-lg mb-2">Giving Back</div>
          <div>by being part of the mission</div>
        </div>
      </section>

      {/* Add more sections as per your screenshots (Events, Volunteers, News, etc.) */}
    </div>
  );
}
