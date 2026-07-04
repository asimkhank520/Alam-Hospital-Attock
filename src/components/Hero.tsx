import React from "react";
import { Phone, Calendar, ArrowUpRight, Shield, Award, Users } from "lucide-react";
import { CONTACT_INFO } from "../data";

// Dynamically reference the generated image
import heroImage from "../assets/images/alam_hospital_hero_1783160583865.jpg";

interface HeroProps {
  onOpenAppointment: () => void;
}

export default function Hero({ onOpenAppointment }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative bg-gradient-to-b from-slate-50 via-teal-50/20 to-white pt-8 pb-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text Description Column (Span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            {/* Soft emergency tag */}
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 bg-teal-100/60 border border-teal-200/50 rounded-full px-4 py-1.5 mb-6 w-fit mx-auto lg:mx-0">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
              </span>
              <span className="text-xs font-semibold text-teal-800 tracking-wide uppercase font-mono">
                Now open 24/7 for Emergency & Patient Care
              </span>
            </div>

            {/* Main display headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight mb-6">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-sky-600">
                Alam Hospital Attock
              </span>
            </h1>

            {/* Friendly introduction */}
            <p className="font-sans text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              A newly built, modern healthcare center providing comprehensive medical care in Attock. Home to expert specialist doctors, dual ultra-sterile operation theaters, 24/7 critical nursing, and full infant nursery care. Your health is our highest lifetime priority.
            </p>

            {/* Call to Actions button group */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <button
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-teal-100 hover:shadow-teal-200 transition-all duration-200 hover:-translate-y-0.5"
                id="hero-book-btn"
              >
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </button>
              
              <a
                href={`tel:${CONTACT_INFO.phoneMobile}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                id="hero-call-btn"
              >
                <Phone className="w-5 h-5 text-teal-600" />
                Call {CONTACT_INFO.phoneMobile}
              </a>
            </div>

            {/* Micro badges / Trust flags */}
            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl text-teal-600">24/7</span>
                <span className="text-xs text-slate-500 font-medium mt-1">Nursing & Pharmacy</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl text-teal-600">8+</span>
                <span className="text-xs text-slate-500 font-medium mt-1">Specialist Doctors</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl text-teal-600">3.6 ★</span>
                <span className="text-xs text-slate-500 font-medium mt-1">69 Google Reviews</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase Column (Span 5) */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end" id="hero-image-column">
            {/* Background design elements */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-teal-300 rounded-full blur-3xl opacity-25"></div>
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-sky-300 rounded-full blur-3xl opacity-25"></div>

            {/* Primary generated image with subtle framing */}
            <div className="relative z-10 w-full max-w-md sm:max-w-lg lg:max-w-none bg-white p-3 rounded-2xl shadow-2xl border border-slate-100 group">
              <div className="relative overflow-hidden rounded-xl aspect-[16/9] lg:aspect-[4/3] bg-slate-100">
                <img 
                  src={heroImage} 
                  alt="Modern clean exterior entrance of Alam Hospital Attock"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  id="hero-main-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                
                {/* Floating badge over image */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg border border-white/20 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono font-bold text-teal-600 uppercase tracking-wide">Brand New Hospital</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">Kamra Road, Attock</p>
                  </div>
                  <a 
                    href="#contact" 
                    className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-teal-600 transition-colors"
                    title="Find on Google Maps"
                    aria-label="Find location"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Little trust float badges */}
              <div className="absolute -top-5 -right-5 hidden md:flex items-center gap-2 bg-white border border-slate-100 px-4 py-2.5 rounded-xl shadow-lg animate-pulse-subtle">
                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-none">All Specialist</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Departments</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
