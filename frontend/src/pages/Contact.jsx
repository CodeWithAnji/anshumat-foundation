import React from "react";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function Contact() {
  return (
    <section className="container mx-auto px-4 py-10 max-w-xl">
      <h1 className="text-3xl font-serif font-bold mb-5 text-primary">
        Contact
      </h1>
      <div className="space-y-4 text-gray-700">
        <div className="flex items-center">
          <FiPhone className="mr-2 text-primary" /> +01 (977) 2599 12
        </div>
        <div className="flex items-center">
          <FiMail className="mr-2 text-primary" /> contact@anshumat.org
        </div>
        <div className="flex items-center">
          <FiMapPin className="mr-2 text-primary" /> Durgapur, West Bengal
          713363, India
        </div>
      </div>
      <form className="mt-6 space-y-4">
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Your Name"
          type="text"
          name="name"
        />
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Your Email"
          type="email"
          name="email"
        />
        <textarea
          className="w-full border rounded px-3 py-2"
          placeholder="Your Message"
          name="message"
          rows={4}
        ></textarea>
        <button
          className="bg-primary text-white font-bold px-6 py-2 rounded-lg"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
