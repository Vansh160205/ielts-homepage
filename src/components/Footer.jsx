import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">IELTS Prep Academy</h3>
            <p className="text-blue-200">
              Your partner in achieving your dream IELTS score.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul>
              <li className="mb-2">
                <a href="#" className="hover:text-yellow-400">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-yellow-400">
                  Courses
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-yellow-400">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-yellow-400">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-blue-200">Email: info@ieltsprep.com</p>
            <p className="text-blue-200">Phone: +91 12345 67890</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-2xl hover:text-yellow-400">
                <FaFacebook />
              </a>
              <a href="#" className="text-2xl hover:text-yellow-400">
                <FaTwitter />
              </a>
              <a href="#" className="text-2xl hover:text-yellow-400">
                <FaInstagram />
              </a>
              <a href="#" className="text-2xl hover:text-yellow-400">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-blue-200 border-t border-blue-800 mt-8 pt-6">
          <p>&copy; 2025 IELTS Prep Academy. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
