import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectItem } from "../types";
import { ZoomIn, LayoutGrid, Eye, ArrowUpRight } from "lucide-react";

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj1",
    title: "Guarda-Corpo em Inox e Vidro Temperado",
    category: "Inox",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    description: "Instalação residencial em Balneário Camboriú, unindo a sofisticação do aço inox 316 polido com vidros verdes laminados.",
    tag: "Inox"
  },
  {
    id: "proj2",
    title: "Mezanino Industrial Reforçado",
    category: "Estruturas",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    description: "Ampliação de espaço para logística comercial em galpão de 400m², com vigas Gerdau e escada metálica antiderrapante.",
    tag: "Estrutura"
  },
  {
    id: "proj3",
    title: "Portão Basculante com Design Ripado",
    category: "Ferro",
    image: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=800&q=80",
    description: "Portão automatizado em ferro galvanizado com acabamento em pintura eletrostática preta fosca de alta durabilidade.",
    tag: "Ferro"
  },
  {
    id: "proj4",
    title: "Escada Helicoidal em Aço Carbono",
    category: "Estruturas",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80",
    description: "Escada em caracol de alta complexidade geométrica projetada para cobertura duplex, com soldas finamente lixadas.",
    tag: "Design"
  },
  {
    id: "proj5",
    title: "Corrimão Duplo Hospitalar em Inox",
    category: "Inox",
    image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80",
    description: "Corrimão sob medida em aço inox 304 escovado em conformidade total com as normas brasileiras de acessibilidade (NBR 9050).",
    tag: "Inox"
  },
  {
    id: "proj6",
    title: "Pórtico Metálico de Entrada Corporativa",
    category: "Ferro",
    image: "https://images.unsplash.com/photo-1563911302283-d2bc1d98c757?auto=format&fit=crop&w=800&q=80",
    description: "Estrutura decorativa e de segurança imponente em ferro escuro para sede administrativa empresarial.",
    tag: "Design"
  }
];

const CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "Inox", label: "Aço Inox" },
  { id: "Ferro", label: "Ferro e Portões" },
  { id: "Estruturas", label: "Estruturas" }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = activeCategory === "all"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="projetos" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Decorative details */}
      <div className="absolute top-0 right-[20%] w-[1px] h-full bg-white/[0.03] pointer-events-none" />
      <div className="absolute top-0 left-[20%] w-[1px] h-full bg-white/[0.03] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#00D2FF]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <span className="w-8 h-[2px] bg-[#00D2FF]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#00D2FF] font-semibold">Portfólio</span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              Nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">Projetos Executados</span>
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-black/60 p-1.5 rounded-none border border-white/10 backdrop-blur-md">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2 rounded-none font-sans font-semibold text-xs uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-[#00D2FF] text-black font-bold shadow-[0_0_15px_rgba(0,210,255,0.4)]"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Masonry/Bento Grid with Framer Motion layout transition */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative rounded-none bg-[#121212] border border-white/5 overflow-hidden shadow-2xl aspect-[4/3] flex flex-col justify-end"
              >
                {/* Background image */}
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center filter brightness-[0.7] group-hover:brightness-[0.4] transition-all"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Corner floating tag */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-none bg-black/85 border border-white/10 font-mono text-[10px] text-[#00D2FF] uppercase tracking-widest font-bold">
                  {project.tag}
                </div>

                {/* Overlay visual hover layout */}
                <div className="relative p-6 sm:p-8 z-10 bg-gradient-to-t from-black via-black/50 to-transparent translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="block font-sans font-bold text-xs uppercase tracking-widest text-[#00D2FF] mb-2">
                    {project.category === "Inox" ? "AÇO INOX" : project.category === "Ferro" ? "FERRO E PORTÕES" : "ESTRUTURAS METÁLICAS"}
                  </span>
                  
                  <h3 className="font-sans font-black text-lg sm:text-xl text-white mb-2 leading-tight">
                    {project.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-widest text-white group/btn"
                  >
                    <span className="border-b border-transparent group-hover/btn:border-[#E60000] pb-0.5 transition-colors">Ver Projeto</span>
                    <span className="h-6 w-6 rounded-none bg-[#E60000]/20 text-[#E60000] group-hover/btn:bg-[#E60000] group-hover/btn:text-white flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight size={12} />
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detailed Lightbox Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-4xl w-full bg-[#121212] rounded-none border border-white/10 overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
              >
                {/* Modal Left - Image */}
                <div className="relative h-64 md:h-full aspect-square md:aspect-auto">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                </div>

                {/* Modal Right - Info */}
                <div className="p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-mono text-xs text-[#00D2FF] uppercase tracking-widest font-semibold border-b border-[#00D2FF]/30 pb-1">
                        {selectedProject.tag}
                      </span>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="p-1.5 rounded-none hover:bg-white/5 text-gray-500 hover:text-white font-mono text-[10px] uppercase tracking-wider transition-colors"
                      >
                        fechar [x]
                      </button>
                    </div>

                    <h3 className="font-sans font-black text-2xl sm:text-3xl text-white mb-4 leading-tight">
                      {selectedProject.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                      {selectedProject.description}
                    </p>

                    <div className="space-y-3 bg-white/[0.01] border border-white/5 rounded-none p-4 sm:p-5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-500 font-semibold uppercase font-mono">Localização</span>
                        <span className="text-slate-300 font-sans">Balneário Camboriú - SC</span>
                      </div>
                      <div className="h-[1px] bg-white/5" />
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-500 font-semibold uppercase font-mono">Material Base</span>
                        <span className="text-slate-300 font-sans">
                          {selectedProject.tag === "Inox" ? "Aço Inoxidável (AISI 304/316)" : "Aço Carbono de Alta Qualidade"}
                        </span>
                      </div>
                      <div className="h-[1px] bg-white/5" />
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-500 font-semibold uppercase font-mono">Acabamento</span>
                        <span className="text-slate-300 font-sans">
                          {selectedProject.tag === "Inox" ? "Escovado Fino / Polido Espelhado" : "Pintura Eletrostática Epóxi"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/5547991698900?text=Ol%C3%A1!%20Vi%20o%20projeto%20de%20guarda-corpo/estrutura%20met%C3%A1lica%20no%20site%20e%20gostaria%20de%20um%20or%C3%A7amento%20parecido."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 text-center rounded-none font-sans font-bold text-xs uppercase tracking-widest text-white bg-[#E60000] hover:bg-[#ff1a1a] shadow-[0_0_15px_rgba(230,0,0,0.3)] transition-all duration-300"
                    >
                      Orçamento Semelhante
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
