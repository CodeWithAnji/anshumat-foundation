import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import MobileMenu from "./MobileMenu";
import logo from "../assets/logo.svg";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About us", to: "/about" },
  { name: "Causes", to: "/causes" },
  { name: "Blog", to: "/blog" },
  { name: "Contact", to: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="bg-primary text-white flex flex-col">
        <div className="container mx-auto flex items-center justify-between py-2 px-4">
          <div className="flex items-center space-x-2">
            <button
              className="block md:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <FiMenu size={28} />
            </button>
            <span className="font-medium text-lg tracking-wide md:hidden">
              TOP MENU
            </span>
          </div>
          <div className="flex-shrink-0 flex items-center mx-auto">
            <img src={logo} alt="logo" className="h-12 w-12 mr-2" />
            <span className="text-black font-serif text-2xl tracking-wider font-semibold font-serif">
              ANSHUMAT
              <br />
              FOUNDATION
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map(({ name, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `text-white font-medium hover:underline transition-all duration-200 underline-offset-2 ${
                    isActive ? "underline text-black font-semibold" : ""
                  }`
                }
              >
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="hidden md:block">
            <Link
              className="bg-white text-primary px-4 py-2 ml-4 rounded font-semibold shadow transition-all duration-200 hover:bg-primary hover:text-white border border-white hover:border-primary"
              to="/donate"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </header>
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
