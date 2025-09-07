import React from "react";

export default function About() {
  return (
    <section className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-bold mb-3 text-primary">
        About Us
      </h1>
      <p className="text-lg text-gray-700 mb-5">
        Anshumat Foundation is a not-for-profit organization dedicated to
        positively transforming lives through education, digital literacy, and
        sustainable skill-building programs across India.
      </p>
      <ul className="list-disc ml-6 text-gray-800">
        <li>Empowering communities for a brighter future.</li>
        <li>Providing accessible learning and employment opportunities.</li>
        <li>Collaborating with partners to create impactful change.</li>
      </ul>
    </section>
  );
}
