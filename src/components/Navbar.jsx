
import React from 'react';
import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className="px-4 py-4 bg-white flex justify-center items-center fixed  z-50 shadow-md w-full"
    >
      <div className="flex items-center justify-between w-full max-w-6xl">
        {/* Logo / Title */}
        <h1
          className="text-2xl font-bold text-[#0B6623] cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          DigitalSusu
        </h1>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-6 text-[#0B6623]">
          <button onClick={() => handleScroll("home")} className="hover:text-green-600 text-sm">
            Home
          </button>
          <button onClick={() => handleScroll("how-it-works")} className="hover:text-green-600 text-sm">
            How it Works
          </button>
          <button onClick={() => handleScroll("who-its-for")} className="hover:text-green-600 text-sm">
            Who it's For
          </button>
          <button onClick={() => handleScroll("testimonials")} className="hover:text-green-600 text-sm">
            Testimonials
          </button>
          <button onClick={() => handleScroll("faq")} className="hover:text-green-600 text-sm">
            FAQ
          </button>
        </div>

        {/* Login / Signup Buttons (Always visible) */}
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/login")}
            className="text-[#0B6623] font-bold px-3 py-1 rounded-xl hover:bg-green-100 transition text-sm"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="bg-[#0B6623] text-white px-3 py-1 rounded-xl hover:bg-green-700 transition text-sm"
          >
            Sign Up
          </button>


        </div>
      </div>
    </header>
  );
}
