import React from "react";
import { Link } from "react-router-dom";
import { FiX, FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function MobileMenu({ open, onClose, navLinks }) {
  return (
    <div
      className={`fixed inset-0 bg-white z-50 transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      } md:hidden flex flex-col`}
      style={{ transitionProperty: "transform" }}
    >
      <div className="border-b p-4 flex items-center justify-between">
        <button onClick={onClose}>
          <FiX size={28} />
        </button>
        <span className="font-semibold tracking-wide text-lg">MENU</span>
        <span />
      </div>
      <nav className="flex flex-col divide-y">
        {navLinks.map(({ name, to }) => (
          <Link
            key={to}
            to={to}
            onClick={onClose}
            className="py-4 px-6 text-lg font-medium hover:bg-primary hover:text-white transition-all duration-200"
          >
            {name}
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-6 space-y-2">
        <Link
          to="/donate"
          className="block bg-primary text-white rounded-lg px-4 py-2 font-bold text-center transition-colors hover:bg-black"
        >
          DONATE NOW
        </Link>
        <div className="flex items-center mt-3 text-black">
          <FiPhone className="mr-2" />
          <span>+01 (977) 2599 12</span>
        </div>
        <div className="flex items-center mt-1 text-black">
          <FiMail className="mr-2" />
          <span>contact@anshumat.org</span>
        </div>
        <div className="flex items-center mt-1 text-black">
          <FiMapPin className="mr-2" />
          <span>Durgapur, West Bengal 713363, India</span>
        </div>
        <div className="flex items-center space-x-3 mt-4">
          {/* Social icons */}
          <a
            href="#"
            aria-label="Facebook"
            className="text-primary hover:text-black"
          >
            <i className="fab fa-facebook"></i>
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="text-primary hover:text-black"
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href="#"
            aria-label="YouTube"
            className="text-primary hover:text-black"
          >
            <i className="fab fa-youtube"></i>
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-primary hover:text-black"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-primary hover:text-black"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
        <form className="mt-4">
          <input
            type="text"
            placeholder="Search"
            className="w-full py-2 rounded border px-2 text-black"
          />
        </form>
      </div>
    </div>
  );
}
