import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Doctors from "./components/Doctors";
import Facilities from "./components/Facilities";
import ContactSection from "./components/ContactSection";
import WhatsAppButton from "./components/WhatsAppButton";
import AppointmentModal from "./components/AppointmentModal";
import Logo from "./components/Logo";
import { CONTACT_INFO } from "./data";
import { Mail, Phone, MapPin, Facebook, Star, Heart } from "lucide-react";

export default function App() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedSpecialist, setSelectedSpecialist] = useState<string | undefined>(undefined);

  const handleOpenAppointment = (specialistTitle?: string) => {
    setSelectedSpecialist(specialistTitle);
    setIsAppointmentOpen(true);
  };

  const handleCloseAppointment = () => {
    setIsAppointmentOpen(false);
    setSelectedSpecialist(undefined);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50 selection:bg-teal-500 selection:text-white" id="main-layout-root">
      
      {/* 1. Header & Navigation */}
      <Navbar onOpenAppointment={() => handleOpenAppointment()} />

      {/* 2. Main Page Layout Sections */}
      <main className="flex-grow" id="main-content-flow">
        
        {/* Hero Section */}
        <Hero onOpenAppointment={() => handleOpenAppointment()} />

        {/* Doctors & Specialties Section */}
        <Doctors onSelectSpecialist={(title) => handleOpenAppointment(title)} />

        {/* Categorized Advanced Facilities Grid */}
        <Facilities />

        {/* Location & Reviews Map Widget */}
        <ContactSection />

      </main>

      {/* 3. Fully Semantic Footer with LocalBusiness Info */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12" id="footer-grid">
            
            {/* Brand Intro (Span 4) */}
            <div className="md:col-span-4 space-y-4">
              <Logo theme="light" iconSize="md" />
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                A premium newly-built healthcare center in Attock. Providing qualified multi-department medical specialization, 24/7 nursing supervision, advanced pediatric baby care nurseries, and general ward admissions.
              </p>
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  {CONTACT_INFO.googleRating} Google Rating
                </span>
                <span>•</span>
                <span>69 Reviews</span>
              </div>
            </div>

            {/* Quick Links Map (Span 3) */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
                Quick Navigation
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href="#home" className="hover:text-teal-400 transition-colors">Home Landing</a>
                </li>
                <li>
                  <a href="#specialists" className="hover:text-teal-400 transition-colors">Specialist Doctors</a>
                </li>
                <li>
                  <a href="#facilities" className="hover:text-teal-400 transition-colors">Medical Facilities</a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-teal-400 transition-colors">Patient Feedback</a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-teal-400 transition-colors">Directions & Map</a>
                </li>
              </ul>
            </div>

            {/* Core Address / Emergency Contacts (Span 5) */}
            <div className="md:col-span-5 space-y-4">
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
                Contact & Location Details
              </h4>
              <ul className="space-y-3.5 text-xs">
                <li className="flex gap-2.5 items-start">
                  <MapPin className="w-4.5 h-4.5 text-teal-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {CONTACT_INFO.address}
                  </span>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>
                    Helpline: <a href={`tel:${CONTACT_INFO.phoneLandline}`} className="hover:text-teal-400 transition-colors font-medium">{CONTACT_INFO.phoneLandline}</a> / <a href={`tel:${CONTACT_INFO.phoneMobile}`} className="hover:text-teal-400 transition-colors font-medium">{CONTACT_INFO.phoneMobile}</a>
                  </span>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>
                    Email: <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-teal-400 transition-colors">{CONTACT_INFO.email}</a>
                  </span>
                </li>
              </ul>

              {/* Social Channels inside Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center gap-4">
                <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-slate-500">Connect:</span>
                <a 
                  href={CONTACT_INFO.facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-teal-600 text-slate-400 hover:text-white transition-all flex items-center justify-center shadow-md"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Sub-Footer Meta info */}
          <div className="mt-12 pt-8 border-t border-slate-800/60 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px]" id="sub-footer-meta">
            <p className="text-slate-500">
              &copy; {new Date().getFullYear()} Alam Hospital Attock. All rights reserved. Registered General Hospital and Medical Clinic.
            </p>
            <p className="text-slate-500 font-mono">
              Designed with precision for Mobile & Desktop. Fully SEO Optimized.
            </p>
          </div>
        </div>
      </footer>

      {/* 4. Constant Floating WhatsApp Right Button */}
      <WhatsAppButton />

      {/* 5. Responsive Appointment Form Booking Overlay */}
      <AppointmentModal 
        isOpen={isAppointmentOpen} 
        onClose={handleCloseAppointment} 
        preSelectedSpecialist={selectedSpecialist}
      />

    </div>
  );
}
