import React, { useState } from "react";
import { Menu, X, Phone, Facebook, Star, Clock } from "lucide-react";
import { CONTACT_INFO } from "../data";
import Logo from "./Logo";

interface NavbarProps {
  onOpenAppointment: () => void;
}

export default function Navbar({ onOpenAppointment }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Specialists", href: "#specialists" },
    { label: "Facilities", href: "#facilities" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <header className="w-full z-40" id="app-header">
      {/* Top Notification/Contact Bar (Hidden on Mobile for brevity, highly dense on desktop) */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800" id="top-info-bar">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center items-center gap-4 text-center sm:text-left">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              Emergency Line: <a href={`tel:${CONTACT_INFO.phoneLandline}`} className="hover:text-teal-400 transition-colors font-medium">{CONTACT_INFO.phoneLandline}</a>
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              Availability: <strong className="text-white font-medium">24/7 Coverage</strong>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="font-semibold text-white">{CONTACT_INFO.googleRating}</span> (69 Google Reviews)
            </span>
            <a 
              href={CONTACT_INFO.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-sky-400 transition-colors"
              aria-label="Visit our Facebook Page"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 transition-all duration-200" id="main-nav-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo/Brand identity */}
            <div className="flex items-center">
              <a href="#home" className="hover:opacity-90 transition-opacity flex items-center">
                <Logo iconSize="md" />
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-teal-600 after:transition-all after:duration-300"
                >
                  {link.label}
                </a>
              ))}
              
              <button
                onClick={onOpenAppointment}
                className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-teal-100 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                id="nav-appointment-btn"
              >
                Book Appointment
              </button>
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-700 hover:text-teal-600 p-2 rounded-lg hover:bg-slate-50 transition-colors focus:outline-none"
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu"
                id="mobile-menu-toggle"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 animate-slide-down" id="mobile-nav-drawer">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block font-sans text-base font-semibold text-slate-700 hover:text-teal-600 hover:bg-teal-50/50 px-4 py-3 rounded-xl transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 px-4">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenAppointment();
                  }}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-teal-50 transition-all text-center"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
