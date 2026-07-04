import React, { useState } from "react";
import { X, Calendar, Phone, User, FileText, CheckCircle2, MessageCircle } from "lucide-react";
import { SPECIALISTS, CONTACT_INFO } from "../data";
import { AppointmentFormInput } from "../types";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedSpecialist?: string;
}

export default function AppointmentModal({ isOpen, onClose, preSelectedSpecialist }: AppointmentModalProps) {
  const [formData, setFormData] = useState<AppointmentFormInput>({
    name: "",
    phone: "",
    specialist: preSelectedSpecialist || SPECIALISTS[0].title,
    date: "",
    timeSlot: "Morning (09:00 AM - 01:00 PM)",
    notes: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync pre-selected specialist if modal re-opens
  React.useEffect(() => {
    if (preSelectedSpecialist) {
      setFormData((prev) => ({ ...prev, specialist: preSelectedSpecialist }));
    }
  }, [preSelectedSpecialist]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please fill in your name, contact phone number, and preferred date.");
      return;
    }
    setIsSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const message = `*Alam Hospital Appointment Request*\n\n` +
      `*Patient Name:* ${formData.name}\n` +
      `*Contact Phone:* ${formData.phone}\n` +
      `*Specialist Requested:* ${formData.specialist}\n` +
      `*Preferred Date:* ${formData.date}\n` +
      `*Preferred Time Slot:* ${formData.timeSlot}\n` +
      `*Patient Notes:* ${formData.notes || "None"}\n\n` +
      `_Please confirm my booking slot. Thank you!_`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/[\s+]/g, "")}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    
    // Reset state and close modal
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in" id="appointment-modal-overlay">
      
      {/* Modal Container */}
      <div 
        className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh] animate-scale-up"
        id="appointment-modal-body"
      >
        
        {/* Header bar */}
        <div className="flex justify-between items-center bg-slate-900 text-white px-6 py-4.5">
          <div>
            <h3 className="font-display font-bold text-lg">Book Consultation Slot</h3>
            <p className="text-[10px] text-teal-400 font-mono tracking-wider uppercase mt-0.5">Alam Hospital Attock</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors focus:outline-none"
            aria-label="Close modal"
            id="close-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="overflow-y-auto p-6 flex-1">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name input */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-teal-600" /> Patient Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter patient full name"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                  required
                />
              </div>

              {/* Contact Phone input */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-teal-600" /> Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +92 332 9926555"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                  required
                />
              </div>

              {/* Specialist Department Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Select Specialist Department *
                </label>
                <select
                  name="specialist"
                  value={formData.specialist}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                >
                  {SPECIALISTS.map((doc) => (
                    <option key={doc.id} value={doc.title}>
                      {doc.title} ({doc.department})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-teal-600" /> Preferred Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Preferred Timing Slot
                  </label>
                  <select
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                  >
                    <option value="Morning (09:00 AM - 01:00 PM)">Morning (09:00 AM - 01:00 PM)</option>
                    <option value="Afternoon (02:00 PM - 05:00 PM)">Afternoon (02:00 PM - 05:00 PM)</option>
                    <option value="Evening (06:00 PM - 09:00 PM)">Evening (06:00 PM - 09:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Short Patient Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-teal-600" /> Patient Symptoms or Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Enter any medical history, symptoms, or requested timings"
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white text-sm px-4 py-3 rounded-xl outline-none transition-all resize-none"
                ></textarea>
              </div>

              {/* Direct Booking Submission button */}
              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-teal-50 hover:shadow-teal-100 transition-all text-center mt-4"
                id="submit-form-btn"
              >
                Schedule Appointment Request
              </button>
            </form>
          ) : (
            /* Success & Redirection step */
            <div className="text-center py-8 px-4 space-y-6" id="appointment-success-view">
              <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10 stroke-[2]" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-slate-900 text-xl">
                  Appointment Request Logged!
                </h4>
                <p className="font-sans text-xs text-slate-500 mt-2 leading-relaxed max-w-xs mx-auto">
                  To complete your booking instantly and lock in your schedule, tap the button below to send your details directly to the Alam Hospital desk on WhatsApp.
                </p>
              </div>

              {/* WhatsApp direct routing */}
              <button
                onClick={handleWhatsAppRedirect}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-emerald-50 hover:shadow-emerald-100 transition-all text-base"
                id="whatsapp-confirm-btn"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                Confirm & Send via WhatsApp
              </button>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="text-xs text-slate-400 hover:text-slate-600 underline font-semibold block mx-auto"
                id="cancel-success-btn"
              >
                Cancel and close window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
