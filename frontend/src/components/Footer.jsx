import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-8">
      <div className="max-w-7xl mx-auto py-8 px-6 flex flex-col md:flex-row md:justify-between">
        <div>
          <div className="font-serif text-2xl font-semibold">
            ANSHUMAT FOUNDATION
          </div>
          <div className="text-gray-400 mt-2">
            Durgapur, West Bengal 713363, India
          </div>
          <div className="text-sm mt-1">
            © {new Date().getFullYear()} Anshumat Foundation. All rights
            reserved.
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:space-x-12 mt-6 md:mt-0 space-y-3 md:space-y-0">
          <a href="#" className="hover:underline">
            Home
          </a>
          <a href="#" className="hover:underline">
            About
          </a>
          <a href="#" className="hover:underline">
            Causes
          </a>
          <a href="#" className="hover:underline">
            Blog
          </a>
          <a href="#" className="hover:underline">
            Contact
          </a>
        </div>
        <div className="flex items-center space-x-4 mt-6 md:mt-0">
          {/* Social Links */}
          <a href="#" className="hover:text-primary">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="hover:text-primary">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="hover:text-primary">
            <i className="fab fa-youtube"></i>
          </a>
          <a href="#" className="hover:text-primary">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
