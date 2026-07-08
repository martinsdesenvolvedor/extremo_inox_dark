import React from "react";
import Logo from "./Logo";
import { Instagram, Send, Phone, Mail, MapPin, ArrowUp, ArrowRight } from "lucide-react";

export default function Footer() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navbarOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-24 pb-12 overflow-hidden">
      
      {/* 1. ANIMATED GLOWING NEON LINE AT THE TOP */}
      <div className="absolute top-0 inset-x-0 h-[2px] overflow-hidden">
        <div className="w-[200%] h-full bg-gradient-to-r from-[#00D2FF] via-[#E60000] to-[#00D2FF] animate-[scroll_10s_linear_infinite]" />
        {/* Glow halo overlay */}
        <div className="absolute top-0 inset-x-0 h-[10px] bg-gradient-to-r from-[#00D2FF]/20 via-[#E60000]/20 to-[#00D2FF]/20 blur-[4px] pointer-events-none" />
      </div>

      {/* Ambient background glows */}
      <div className="absolute left-10 bottom-10 w-80 h-80 rounded-full bg-[#00D2FF]/5 blur-[100px] pointer-events-none" />
      <div className="absolute right-10 top-10 w-80 h-80 rounded-full bg-[#E60000]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Column 1 - Brand description */}
          <div className="lg:col-span-4 space-y-6">
            <div className="cursor-pointer" onClick={handleBackToTop}>
              <Logo className="h-12" />
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
              Especialistas na fabricação de portões, corrimãos, guarda-corpos e estruturas metálicas em aço inox e ferro. Levamos precisão técnica, segurança certificada e design de luxo para Balneário Camboriú e região litorânea de Santa Catarina.
            </p>
            <div className="flex items-center gap-3">
              {/* Instagram link specified in prompt */}
              <a
                href="https://www.instagram.com/extremo.inox/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-none bg-white/5 border border-white/10 hover:border-[#E60000] hover:bg-red-950/15 text-gray-400 hover:text-[#E60000] flex items-center justify-center transition-all duration-300"
                aria-label="Siga Extremo Inox no Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest">
              Links Rápidos
            </h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm">
              {[
                { id: "home", label: "Home" },
                { id: "sobre", label: "Sobre Nós" },
                { id: "servicos", label: "Serviços" },
                { id: "projetos", label: "Projetos" },
                { id: "depoimentos", label: "Depoimentos" },
                { id: "clientes", label: "Parceiros" },
                { id: "contato", label: "Contato" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScrollTo(link.id)}
                    className="text-gray-400 hover:text-[#00D2FF] transition-colors flex items-center gap-1.5 group cursor-pointer"
                  >
                    <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services quick look */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest">
              Principais Serviços
            </h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-gray-400">
              <li>
                <button onClick={() => handleScrollTo("servicos")} className="hover:text-[#00D2FF] transition-colors text-left cursor-pointer">
                  Guarda-Corpos e Corrimãos
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("servicos")} className="hover:text-[#00D2FF] transition-colors text-left cursor-pointer">
                  Portões e Grades Artísticas
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("servicos")} className="hover:text-[#00D2FF] transition-colors text-left cursor-pointer">
                  Estruturas Metálicas Sob Medida
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("servicos")} className="hover:text-[#00D2FF] transition-colors text-left cursor-pointer">
                  Mezaninos e Escadas de Aço
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo("servicos")} className="hover:text-[#00D2FF] transition-colors text-left cursor-pointer">
                  Revitalização e Manutenção de Inox
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact list */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest">
              Fale Conosco
            </h4>
            <ul className="space-y-4 font-sans text-xs sm:text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#E60000] mt-1 flex-shrink-0" />
                <span>Balneário Camboriú - SC, Brasil</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#00D2FF] flex-shrink-0" />
                <a href="https://wa.me/5547991698900" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  (47) 99169-8900
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#00D2FF] flex-shrink-0" />
                <a href="mailto:extremo.inox@gmail.com" className="hover:text-white transition-colors">
                  extremo.inox@gmail.com
                </a>
              </li>
              <li className="pt-2 border-t border-white/5 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                Atendimento: Seg a Sex - 8h às 18h
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="font-mono text-[11px] text-gray-500 tracking-wider">
            &copy; {new Date().getFullYear()} EXTREMO INOX SERRALHERIA. Todos os direitos reservados.
            <span className="block sm:inline sm:ml-2 text-gray-600">| Balneário Camboriú - SC</span>
          </div>
          
          {/* Back to top button */}
          <button
            onClick={handleBackToTop}
            className="h-10 w-10 rounded-none border border-white/10 hover:border-[#00D2FF] bg-white/5 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer"
            aria-label="Voltar para o topo"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
}
