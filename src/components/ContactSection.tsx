import React from "react";
import { MapPin, Phone, Mail, Facebook, Star, Clock, ExternalLink, MessageCircle } from "lucide-react";
import { CONTACT_INFO, REVIEWS } from "../data";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Contact Details & Patient Reviews (Span 6) */}
          <div className="lg:col-span-6 space-y-12">
            <div>
              <span className="text-xs font-bold text-teal-600 tracking-widest uppercase font-mono bg-teal-50 px-3.5 py-1.5 rounded-full">
                Get In Touch
              </span>
              <h2 
                id="contact-heading" 
                className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-5"
              >
                Reach Out or Visit Alam Hospital
              </h2>
              <p className="font-sans text-base text-slate-500 leading-relaxed mb-8">
                Located centrally on Kamra Road, opposite People's Colony, we are readily accessible for outpatient consults and round-the-clock medical emergencies.
              </p>

              {/* Direct Communication Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="contact-channels">
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-3 bg-teal-100 text-teal-700 rounded-lg shrink-0">
                    <Phone className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">Landline Phone</h3>
                    <p className="font-sans text-xs text-slate-400 mt-0.5">For inquiries</p>
                    <a href={`tel:${CONTACT_INFO.phoneLandline}`} className="block font-sans text-sm font-semibold text-teal-600 hover:underline mt-1">
                      {CONTACT_INFO.phoneLandline}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-3 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
                    <MessageCircle className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">Mobile & WhatsApp</h3>
                    <p className="font-sans text-xs text-slate-400 mt-0.5">24/7 Hotline</p>
                    <a href={`tel:${CONTACT_INFO.phoneMobile}`} className="block font-sans text-sm font-semibold text-emerald-600 hover:underline mt-1">
                      {CONTACT_INFO.phoneMobile}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                  <div className="p-3 bg-indigo-100 text-indigo-700 rounded-lg shrink-0">
                    <Mail className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm">Official Email Address</h3>
                    <p className="font-sans text-xs text-slate-400 mt-0.5">For documentation & corporate queries</p>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="block font-sans text-sm font-semibold text-indigo-600 hover:underline mt-1">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Reviews & Rating Card */}
            <div className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-2xl" id="reviews">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-200/60 pb-6">
                <div>
                  <h3 className="font-display font-bold text-slate-900 text-lg">
                    What Our Patients Say
                  </h3>
                  <p className="font-sans text-xs text-slate-500 mt-1">
                    Based on verified hospital patient reviews on Google Maps
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                  <Star className="w-5 h-5 fill-amber-400 stroke-amber-400" />
                  <span className="font-display font-extrabold text-slate-900 text-base">{CONTACT_INFO.googleRating}</span>
                  <span className="text-xs text-slate-400 font-medium">/ 5 ({CONTACT_INFO.googleReviewCount} reviews)</span>
                </div>
              </div>

              {/* Dynamic Review slider or structured quotes */}
              <div className="space-y-4">
                {REVIEWS.map((rev) => (
                  <blockquote 
                    key={rev.id} 
                    className="bg-white p-4.5 rounded-xl border border-slate-100/80 shadow-sm relative text-left"
                  >
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-sans text-xs font-bold text-slate-800">{rev.author}</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="font-sans text-xs text-slate-500 italic leading-relaxed">
                      "{rev.text}"
                    </p>
                    <span className="block text-[10px] text-slate-400 text-right mt-1.5 font-mono">{rev.date}</span>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Interactive Map and Address Details (Span 6) */}
          <div className="lg:col-span-6 space-y-8 lg:sticky lg:top-28">
            {/* Address Banner */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden" id="address-banner">
              <div className="absolute right-[-40px] bottom-[-40px] w-48 h-48 bg-teal-600/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <span className="text-[10px] font-mono tracking-widest text-teal-400 font-semibold uppercase bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded">
                  Hospital Location
                </span>
                <h3 className="font-display font-bold text-xl text-white mt-4 mb-4">
                  Alam Hospital Attock
                </h3>
                
                <div className="space-y-4.5">
                  <div className="flex gap-3.5 items-start">
                    <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-400">Complete Postal Address</p>
                      <p className="font-sans text-sm text-slate-100 font-medium leading-relaxed mt-0.5">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-400">Operation Timings</p>
                      <p className="font-sans text-sm text-slate-100 font-medium leading-relaxed mt-0.5">
                        Open 24 Hours / 7 Days a Week (including Holidays)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <a
                    href={CONTACT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-3 px-5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-teal-900/30"
                  >
                    Get GPS Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold py-3 px-5 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <Facebook className="w-4 h-4 text-sky-400" />
                    Our Facebook Page
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Visual Mock/Iframe */}
            <div className="bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] relative group shadow-sm">
              {/* Map Iframe pointing to Attock Location for real visual utility */}
              <iframe 
                title="Alam Hospital Attock Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.1527622944065!2d72.357284!3d33.771239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df2befb5f88db1%3A0xe54d8b5843b17fb!2sAlam%20Hospital!5e0!3m2!1sen!2s!4v1714850000000!5m2!1sen!2s" 
                className="w-full h-full border-0 group-hover:scale-[1.01] transition-transform duration-500" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
