import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a helpful chat tooltip after 3 seconds to guide the visitor
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    // Hide tooltip after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 11000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleClick = () => {
    const text = encodeURIComponent(
      "Hello Alam Hospital! I visited your website and would like to ask a question or book an appointment."
    );
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/[\s+]/g, "")}?text=${text}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex items-center justify-end"
      id="whatsapp-floating-container"
    >
      {/* Tooltip text bubble */}
      {showTooltip && (
        <div 
          className="absolute right-16 mr-2 hidden md:flex flex-col bg-white text-slate-800 text-xs px-4 py-2.5 rounded-xl shadow-xl border border-teal-100 max-w-xs animate-fade-in"
          id="whatsapp-tooltip-bubble"
        >
          <p className="font-semibold text-teal-600 mb-0.5">Need assistance?</p>
          <p className="text-slate-500 leading-tight">Chat with Alam Hospital via WhatsApp. We are here 24/7!</p>
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute top-1 right-1.5 text-slate-400 hover:text-slate-600 font-bold"
            title="Close hint"
          >
            &times;
          </button>
          {/* Tooltip little tail */}
          <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-teal-100 rotate-45"></div>
        </div>
      )}

      {/* Pulsing visual outer rings */}
      <div className="absolute w-16 h-16 rounded-full bg-emerald-500 opacity-20 animate-ping"></div>
      <div className="absolute w-14 h-14 rounded-full bg-emerald-400 opacity-30 animate-pulse"></div>

      {/* Primary interactive green WhatsApp button */}
      <button
        onClick={handleClick}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-emerald-200"
        title="Chat on WhatsApp"
        aria-label="Contact Alam Hospital on WhatsApp"
        id="whatsapp-trigger-btn"
      >
        <MessageCircle className="w-7 h-7 stroke-[2.2] group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Active online dot indicator */}
        <span className="absolute top-0 right-0 block h-3.5 w-3.5 rounded-full ring-2 ring-white bg-green-400"></span>
      </button>
    </div>
  );
}
