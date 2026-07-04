import React from "react";
import * as Icons from "lucide-react";
import { SPECIALISTS } from "../data";
import { DoctorSpecialist } from "../types";

// Helper component to render Lucide icons dynamically
function DoctorIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Stethoscope className={className} />;
  return <IconComponent className={className} />;
}

interface DoctorsProps {
  onSelectSpecialist: (title: string) => void;
}

export default function Doctors({ onSelectSpecialist }: DoctorsProps) {
  return (
    <section id="specialists" className="py-20 bg-white" aria-labelledby="specialists-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 tracking-widest uppercase font-mono bg-teal-50 px-3.5 py-1.5 rounded-full">
            Our Medical Departments
          </span>
          <h2 
            id="specialists-heading" 
            className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-5"
          >
            Consult with Qualified Specialist Doctors
          </h2>
          <p className="font-sans text-base text-slate-500 leading-relaxed">
            Alam Hospital hosts renowned medical specialists who bring extensive clinical expertise to each department, providing personalized care and reliable diagnosis.
          </p>
        </div>

        {/* Specialists Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8" id="specialists-grid">
          {SPECIALISTS.map((doctor: DoctorSpecialist) => (
            <div
              key={doctor.id}
              className="group bg-slate-50 hover:bg-white p-6 rounded-2xl border border-slate-100 hover:border-teal-100 transition-all duration-300 hover:shadow-xl hover:shadow-teal-50/40 flex flex-col justify-between"
              id={`specialist-card-${doctor.id}`}
            >
              <div>
                {/* Round icon wrapper */}
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300 shadow-sm shadow-teal-100">
                  <DoctorIcon name={doctor.iconName} className="w-6 h-6 stroke-[1.8]" />
                </div>

                {/* Specialist Title */}
                <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-teal-700 transition-colors duration-200">
                  {doctor.title}
                </h3>
                
                {/* Secondary Department Tag */}
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono mt-1 mb-4">
                  {doctor.department}
                </p>

                {/* Description details */}
                <p className="font-sans text-xs text-slate-500 leading-relaxed">
                  {doctor.description}
                </p>
              </div>

              {/* Action Buttons inside cards */}
              <div className="mt-6 pt-4 border-t border-slate-100/60">
                <button
                  onClick={() => onSelectSpecialist(doctor.title)}
                  className="w-full text-center py-2 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-colors flex items-center justify-center gap-1.5 focus:outline-none"
                  aria-label={`Book appointment for ${doctor.title}`}
                >
                  Book Consultation
                  <Icons.ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Info */}
        <div className="mt-16 bg-gradient-to-r from-teal-50 to-sky-50 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6 border border-teal-100/30">
          <div className="text-center sm:text-left">
            <h4 className="font-display font-bold text-slate-900 text-lg">
              Have a special medical inquiry?
            </h4>
            <p className="font-sans text-xs text-slate-500 mt-1 max-w-xl">
              Our support helpline is active 24/7. Get in touch directly to verify doctor timings, duty rosters, or special surgical availability.
            </p>
          </div>
          <a
            href={`tel:+923329926555`}
            className="whitespace-nowrap bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg transition-colors flex items-center gap-2"
          >
            <Icons.Phone className="w-4 h-4 text-teal-400" />
            Contact Helpline Now
          </a>
        </div>

      </div>
    </section>
  );
}
