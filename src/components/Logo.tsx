import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  textPosition?: "right" | "bottom";
  iconSize?: "sm" | "md" | "lg" | "xl";
  theme?: "light" | "dark"; // "light" means white text on dark background, "dark" means dark slate text on white background
}

export default function Logo({
  className = "",
  showText = true,
  textPosition = "right",
  iconSize = "md",
  theme = "dark"
}: LogoProps) {
  
  // Icon dimensions mapping
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24"
  };

  return (
    <div 
      className={`inline-flex ${textPosition === "right" ? "flex-row items-center gap-3" : "flex-col items-center text-center gap-3"} ${className}`}
      id="alam-hospital-logo-brand"
    >
      {/* Stylized Flask & Microscope SVG Icon */}
      <div className={`relative shrink-0 ${sizeClasses[iconSize]}`} id="logo-svg-container">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Definitions for gorgeous gradients and shadows */}
          <defs>
            {/* The signature colorful gradient of the flask */}
            <linearGradient id="logoFlaskGrad" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f43f5e" /> {/* Pink/Red at the top neck */}
              <stop offset="35%" stopColor="#ec4899" /> {/* Magenta */}
              <stop offset="65%" stopColor="#8b5cf6" /> {/* Indigo/Purple in the center */}
              <stop offset="100%" stopColor="#06b6d4" /> {/* Cyan/Teal at the bottom */}
            </linearGradient>
            
            {/* Glowing filter for bubbles */}
            <filter id="bubbleGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Bubbles Rising from the Neck (y < 15) */}
          {/* Blue bubble top-center */}
          <circle cx="50" cy="5" r="2.2" fill="#06b6d4" filter="url(#bubbleGlow)" />
          {/* Purple bubble upper left */}
          <circle cx="45" cy="11" r="1.5" fill="#8b5cf6" filter="url(#bubbleGlow)" />
          {/* Pink bubble upper right */}
          <circle cx="55" cy="10" r="1.8" fill="#ec4899" filter="url(#bubbleGlow)" />
          {/* Small cyan bubble center */}
          <circle cx="50" cy="13" r="1.2" fill="#06b6d4" />
          
          {/* Stylized Science Flask Container */}
          {/* Path: Lip at 15 -> neck -> round body -> bottom curve -> return */}
          <path
            d="M 41,15 
               H 59 
               V 18 
               H 56 
               V 30.5 
               C 68.5,35 77,46.5 77,60 
               C 77,75 65,87 50,87 
               C 35,87 23,75 23,60 
               C 23,46.5 31.5,35 44,30.5 
               V 18 
               H 41 
               Z"
            fill="url(#logoFlaskGrad)"
          />

          {/* Microscope Silhouette inside the Flask (drawn in White negative space) */}
          {/* Detailed custom SVG path representing eyepiece, arm, stage, condenser, and base */}
          <g transform="translate(1, 0)">
            {/* Microscope Base Ring */}
            <path 
              d="M 37,67.5 C 37,62.5 42,60 49,60 C 56,60 61,62.5 61,67.5 H 63 V 70 H 35 V 67.5 Z" 
              fill="white" 
            />
            
            {/* Microscope Curved Arm */}
            <path 
              d="M 52,60 C 55.5,59.5 58.5,56 58.5,51.5 C 58.5,47 56,44.5 53.5,44.5" 
              stroke="white" 
              strokeWidth="3" 
              strokeLinecap="round" 
              fill="none" 
            />

            {/* Microscope Stage / Plate */}
            <rect x="35" y="55.5" width="16" height="2.5" rx="0.5" fill="white" />
            
            {/* Microscope Focus Adjustment Knob */}
            <circle cx="54" cy="55.5" r="2.2" fill="white" />

            {/* Microscope Eyepiece Tube (Tilted left at 30 degrees) */}
            {/* Center of rotation is 43, 44 */}
            <g transform="rotate(-30 43 44)">
              {/* Main tube */}
              <rect x="41.5" y="32" width="4.5" height="15" rx="0.8" fill="white" />
              {/* Eyepiece top ring */}
              <rect x="40" y="29.5" width="7.5" height="2.5" rx="0.5" fill="white" />
              {/* Objective lens piece bottom */}
              <rect x="42.5" y="47" width="2.5" height="4" fill="white" />
            </g>
          </g>
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className={`flex flex-col ${textPosition === "right" ? "text-left" : "text-center"}`} id="logo-brand-typography">
          {/* Primary Main Brand Text */}
          <span className={`font-display font-extrabold tracking-tight leading-none text-base md:text-lg lg:text-xl uppercase ${
            theme === "light" ? "text-white" : "text-slate-900"
          }`}>
            Alam Hospital <span className="text-teal-400 font-bold">&</span>
          </span>
          
          {/* Subtitle / Laboratories Text with horizontal rules */}
          <div className="flex items-center gap-1.5 mt-1">
            <span className="h-[1.5px] w-3 md:w-5 bg-pink-500 shrink-0"></span>
            <span className="font-display font-bold text-pink-500 tracking-[0.15em] uppercase text-[9px] md:text-[10px] leading-none whitespace-nowrap">
              Laboratories
            </span>
            <span className="h-[1.5px] w-3 md:w-5 bg-pink-500 shrink-0"></span>
          </div>
        </div>
      )}
    </div>
  );
}
