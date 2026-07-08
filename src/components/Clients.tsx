import React from "react";

export default function Clients() {
  const partners = [
    { name: "FG EMPREENDIMENTOS", color: "hover:text-[#00D2FF] hover:border-[#00D2FF]/30" },
    { name: "EMBRAED LUXURY", color: "hover:text-[#E60000] hover:border-[#E60000]/30" },
    { name: "PASQUALOTTO & GT", color: "hover:text-[#00D2FF] hover:border-[#00D2FF]/30" },
    { name: "MENDES SIBARA", color: "hover:text-[#E60000] hover:border-[#E60000]/30" },
    { name: "ALENCAR ARQ", color: "hover:text-[#00D2FF] hover:border-[#00D2FF]/30" },
    { name: "SUL SANEAMENTO", color: "hover:text-[#E60000] hover:border-[#E60000]/30" },
    { name: "CONSTRUTORA BC", color: "hover:text-[#00D2FF] hover:border-[#00D2FF]/30" },
  ];

  // Double the array to ensure perfect infinite visual loop spacing
  const doublePartners = [...partners, ...partners];

  return (
    <section id="clientes" className="relative py-16 bg-[#050505] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gray-500 font-semibold block">
          Parceiros de Confiança & Grandes Construtoras
        </span>
      </div>

      {/* Infinite Logo Carousel Wrapper */}
      <div className="relative flex w-full overflow-x-hidden">
        {/* Subtle left gradient fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        {/* Subtle right gradient fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        {/* Scrolling flex row */}
        <div className="flex gap-16 md:gap-24 items-center animate-[scroll_30s_linear_infinite] whitespace-nowrap min-w-full py-4">
          {doublePartners.map((p, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center justify-center px-6 py-3 border border-white/5 bg-white/[0.01] rounded-none font-sans font-black text-sm md:text-base tracking-[0.25em] text-gray-500 grayscale opacity-45 cursor-pointer hover:grayscale-0 hover:opacity-100 hover:bg-black/60 transition-all duration-300 ${p.color}`}
            >
              {/* Abstract mini icon mark before name to represent real logos */}
              <span className="inline-block mr-2 text-[10px] font-mono opacity-60">■</span>
              {p.name}
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind global custom scroll keyframes injection */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </section>
  );
}
