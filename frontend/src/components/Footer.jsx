import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer bg-gray-900 text-white py-8 mt-10">
      <div className="footer-container container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
          <ul className="space-y-1">
            <li>
              <a href="/" className="hover:text-gray-400 transition-colors">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-gray-400 transition-colors">About</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-gray-400 transition-colors">Contact</a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h4 className="font-semibold text-lg mb-2">Connect</h4>
          <div className="flex flex-row space-x-4">
            <a
              href="https://github.com/sharan"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/sharan"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:sharan@gmail.com"
              className="hover:text-gray-400 transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-section mt-4 md:mt-0 text-center md:text-right text-gray-400">
          © 2026 Sharan — All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
