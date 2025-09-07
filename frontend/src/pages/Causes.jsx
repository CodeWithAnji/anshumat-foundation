import React from "react";

const causes = [
  {
    title: "Digital Learning Circles",
    desc: "Interactive sessions boosting digital skills for youth.",
  },
  {
    title: "Women Upliftment",
    desc: "Programs focusing on skill-building for women.",
  },
  {
    title: "Mentor Circles",
    desc: "Guidance and mentorship for sustainable careers.",
  },
];
export default function Causes() {
  return (
    <section className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-bold mb-5 text-primary">
        Our Causes
      </h1>
      <div className="grid gap-8 md:grid-cols-3">
        {causes.map((cause, idx) => (
          <div key={idx} className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-bold font-serif mb-2">{cause.title}</h2>
            <p className="text-gray-700">{cause.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
