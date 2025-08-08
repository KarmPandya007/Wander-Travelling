import React from "react";
import { NavLink } from "react-router-dom";
import navlogo from "../assets/navlogo.jpg";

const Navbar = () => {
  return (
    <div className='sticky top-0 z-50 animate-slideDown'>
      <nav className="bg-opacity-90 backdrop-blur-xl shadow-sm py-5 flex justify-evenly items-center gap-100 nav">

        <div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform animate-slideDown">
          <img src={navlogo} alt='navlogo' className="rounded-full h-10 w-10 shadow-md border border-gray-300" />
          <span className="text-2xl md:text-3xl font-semibold text-stone-900 tracking-tight">
            WANDER
          </span>
        </div>

        <div className="hidden md:flex flex-row items-center gap-5 text-base md:text-lg ml-3 animate-slideDown">
          <ul className="flex flex-row items-center gap-7 text-gray-800 font-semibold">
            <NavLink to="/" className={(e) => { return e.isActive ? "nav-link" : "" }}>Home</NavLink>
            <NavLink to="/services" className={(e) => { return e.isActive ? "nav-link" : "" }}>Services</NavLink>
            <NavLink to="/explore" className={(e) => { return e.isActive ? "nav-link" : "" }}>Explore</NavLink>
            <NavLink to="/signin" className={(e) => { return e.isActive ? "nav-link" : "" }}>Sign in</NavLink>
            <NavLink to="/signup" className={(e) => { return e.isActive ? "nav-link" : "" }}>Sign up</NavLink>
          </ul>
        </div>
      </nav>

    </div>
  );
};

export default Navbar;

