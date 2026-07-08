import React, { useState } from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip banner */}
      <div
        className={`px-4 py-2 rounded-none bg-[#121212] border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.25)] text-white text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 pointer-events-none ${
          showTooltip ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        }`}
      >
        Solicite um orçamento
      </div>

      {/* Floating pulsing button */}
      <a
        href="https://wa.me/5547991698900"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative h-14 w-14 rounded-none bg-emerald-500 text-white flex items-center justify-center shadow-[0_4px_20px_rgba(16,185,129,0.5)] hover:shadow-[0_4px_30px_rgba(16,185,129,0.8)] hover:scale-110 transition-all duration-300 cursor-pointer"
        aria-label="Fale conosco no WhatsApp"
      >
        {/* Pulsing ring visual layers */}
        <span className="absolute -inset-2 rounded-none border border-emerald-500/40 animate-ping opacity-75 pointer-events-none" />
        <span className="absolute -inset-4 rounded-none border border-emerald-500/20 animate-pulse pointer-events-none" />
        
        <MessageCircle size={28} className="fill-current stroke-[2px]" />
      </a>
    </div>
  );
}
