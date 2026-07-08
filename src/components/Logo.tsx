import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Rotated gradient diamond icon containing an 'E' */}
      <div className="w-10 h-10 bg-gradient-to-br from-[#00D2FF] to-[#E60000] flex items-center justify-center rounded-sm rotate-45 shadow-[0_0_15px_rgba(0,210,255,0.25)] flex-shrink-0">
        <span className="-rotate-45 font-sans font-black text-xl text-white tracking-normal select-none">E</span>
      </div>
      
      {showText && (
        <div className="flex flex-col leading-none text-left">
          <span className="text-xl font-sans font-black tracking-tighter text-white">
            EXTREMO <span className="text-[#00D2FF]">INOX</span>
          </span>
          <span className="text-[8px] tracking-[0.3em] uppercase text-gray-500 font-bold font-mono mt-0.5">
            Serralheria Industrial
          </span>
        </div>
      )}
    </div>
  );
}

