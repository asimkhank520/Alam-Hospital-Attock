import React, { useState } from "react";
import { CheckCircle2, ShieldAlert, FlaskConical, Activity, ActivitySquare, Heart, Shield } from "lucide-react";
import { FACILITIES } from "../data";
import { FacilityItem } from "../types";

export default function Facilities() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Facilities" },
    { id: "diagnostic", label: "Diagnostics & Labs" },
    { id: "clinical", label: "Surgical & Wards" },
    { id: "baby-care", label: "Newborn Care" },
    { id: "support", label: "Pharmacy & Support" },
  ];

  // Map item categories appropriately, especially handling baby care items specifically
  const filteredFacilities = FACILITIES.filter((item) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "baby-care") {
      // Return incubator, phototherapy, nursery, warmer or newborn care
      return (
        item.id.includes("nursery") ||
        item.id.includes("incubator") ||
        item.id.includes("phototherapy") ||
        item.id.includes("warmer") ||
        item.id.includes("newborn-care")
      );
    }
    return item.category === activeCategory;
  });

  return (
    <section id="facilities" className="py-20 bg-slate-50" aria-labelledby="facilities-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-teal-600 tracking-widest uppercase font-mono bg-teal-100/50 px-3.5 py-1.5 rounded-full">
            State of the Art Facilities
          </span>
          <h2 
            id="facilities-heading" 
            className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-5"
          >
            Fully Equipped for Emergency & Scheduled Care
          </h2>
          <p className="font-sans text-base text-slate-500 leading-relaxed">
            From modern clinical diagnosis to sterile operating theaters and complete neonatal nurseries, Alam Hospital provides top-tier healthcare infrastructures.
          </p>
        </div>

        {/* Categories Tab Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="facilities-filter-tabs">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none ${
                activeCategory === tab.id
                  ? "bg-teal-600 text-white shadow-md shadow-teal-100"
                  : "bg-white text-slate-600 border border-slate-100 hover:border-slate-200 hover:bg-slate-50"
              }`}
              id={`tab-btn-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300"
          id="facilities-filtered-grid"
        >
          {filteredFacilities.map((facility: FacilityItem) => (
            <div
              key={facility.id}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
              id={`facility-card-${facility.id}`}
            >
              {/* Checkmark icon box with custom coloring based on diagnostics or newborn care */}
              <div className={`mt-0.5 p-2 rounded-xl shrink-0 ${
                facility.id.includes("nursery") || facility.id.includes("newborn-care") || facility.id.includes("incubator")
                  ? "bg-sky-50 text-sky-600"
                  : "bg-teal-50 text-teal-600"
              }`}>
                <CheckCircle2 className="w-5 h-5 stroke-[2]" />
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900 text-base leading-tight">
                  {facility.name}
                </h3>
                <p className="font-sans text-xs text-slate-500 mt-2 leading-relaxed">
                  {facility.description}
                </p>
                
                {/* Visual mini tag inside the card */}
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-semibold mt-3">
                  {facility.id.includes("nursery") || facility.id.includes("newborn") || facility.id.includes("incubator") || facility.id.includes("phototherapy") || facility.id.includes("warmer")
                    ? "Neonatal Unit"
                    : facility.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Important Pharmacy & Staff Highlight block */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
          <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6 stroke-[2]" />
          </div>
          <div>
            <h4 className="font-display font-bold text-slate-900 text-base">
              Continuous 24/7 Coverage with Certified Pharmacy & Nursing Staff
            </h4>
            <p className="font-sans text-xs text-slate-500 mt-1">
              No matter what time of day or night, our qualified nursing personnel are present in the wards. Our in-house pharmacy is open around the clock, guaranteeing prompt medical supply whenever required.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
