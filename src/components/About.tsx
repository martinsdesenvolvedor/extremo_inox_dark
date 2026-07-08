import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ShieldCheck, Award, Users, CheckCircle, Flame, Hammer, Calendar, Layout } from "lucide-react";

// Helper component for animated numbers
function AnimatedCounter({ value, duration = 2000, suffix = "" }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.min(Math.abs(Math.floor(totalMiliseconds / end)), 50);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tighter drop-shadow-[0_0_15px_rgba(0,210,255,0.2)]">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const diffs = [
    { title: "Acabamento Impecável", desc: "Soldas invisíveis, polimento cirúrgico e superfícies perfeitamente alinhadas.", icon: <ShieldCheck className="text-[#00D2FF]" size={20} /> },
    { title: "Materiais de Alta Qualidade", desc: "Aço Inox 304/316 e ligas de ferro tratadas contra corrosão e maresia.", icon: <Award className="text-[#E60000]" size={20} /> },
    { title: "Equipe Especializada", desc: "Profissionais qualificados com certificações de segurança e soldagem.", icon: <Users className="text-[#00D2FF]" size={20} /> },
    { title: "Atendimento Personalizado", desc: "Planejamento consultivo, visitas técnicas e suporte em todas as etapas.", icon: <CheckCircle className="text-[#E60000]" size={20} /> },
    { title: "Compromisso com Prazos", desc: "Cronogramas rigorosamente cumpridos com logística otimizada.", icon: <Calendar className="text-[#00D2FF]" size={20} /> },
    { title: "Segurança Certificada", desc: "Cálculos estruturais precisos que garantem estabilidade total.", icon: <Flame className="text-[#E60000]" size={20} /> },
    { title: "Excelência na Execução", desc: "Serralheria fina que combina as melhores técnicas artesanais com tecnologia.", icon: <Hammer className="text-[#00D2FF]" size={20} /> },
    { title: "Soluções Sob Medida", desc: "Adequação completa a projetos arquitetônicos complexos e autorais.", icon: <Layout className="text-[#E60000]" size={20} /> }
  ];

  const stats = [
    { value: 1200, label: "Projetos Entregues", suffix: "+" },
    { value: 850, label: "Clientes Satisfeitos", suffix: "+" },
    { value: 15, label: "Anos de Experiência", suffix: "" },
    { value: 450, label: "Obras Concluídas", suffix: "+" }
  ];

  return (
    <section id="sobre" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background industrial detailing */}
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#E60000]/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-[#00D2FF]/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#00D2FF]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D2FF] font-semibold">Quem Somos</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Conheça a <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">Extremo Inox</span>
          </h2>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Block - Styled Metal Plaque/Card */}
          <div className="lg:col-span-5 relative group">
            {/* Ambient outline glows */}
            <div className="absolute -inset-1 rounded-none bg-gradient-to-tr from-[#00D2FF] to-[#E60000] opacity-10 blur-md group-hover:opacity-25 transition-all duration-700" />
            
            {/* The Plaque content */}
            <div className="relative rounded-none bg-black/60 border border-white/10 p-8 sm:p-10 shadow-2xl overflow-hidden">
              {/* Metallic grid texture backing inside card */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(90deg, #333 1px, transparent 1px), linear-gradient(#333 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              
              <div className="relative z-10">
                <h3 className="font-sans font-bold text-2xl text-white mb-4 flex items-center gap-2">
                  <span className="h-6 w-1 bg-[#E60000]" />
                  Serralheria de Alto Padrão
                </h3>
                <p className="font-sans text-gray-400 leading-relaxed text-sm sm:text-base mb-6">
                  Sediada na próspera região de Balneário Camboriú - SC, a <strong>Extremo Inox</strong> nasceu com o propósito de redefinir o conceito de serralheria fina. Combinamos maquinário industrial de última geração e precisão técnica de soldagem para entregar acabamentos impecáveis.
                </p>
                <p className="font-sans text-gray-400 leading-relaxed text-sm sm:text-base mb-6">
                  Atuamos fortemente na fabricação de guarda-corpos, corrimãos, portões, coberturas, mezaninos e projetos especiais. Atendemos com extrema dedicação residências de alto padrão, construtoras renomadas, condomínios de luxo e plantas comerciais de grande porte.
                </p>
                <div className="pt-4 border-t border-white/5 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-none bg-cyan-950/20 border border-[#00D2FF]/20 flex items-center justify-center text-[#00D2FF]">
                    <Flame size={18} className="animate-pulse" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-gray-500 uppercase tracking-wider">Compromisso Extremo</span>
                    <span className="block text-sm font-sans font-semibold text-slate-300">Precisão Alemã, Alma Brasileira</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block - Bento-like 8 Differentiators Grid */}
          <div className="lg:col-span-7">
            <h4 className="font-sans font-bold text-lg text-slate-300 uppercase tracking-widest mb-8 text-center md:text-left">
              Por que nos escolher?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {diffs.map((diff, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-4 p-5 rounded-none bg-white/[0.01] border border-white/5 hover:border-[#00D2FF]/30 hover:bg-white/[0.03] transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-none bg-black/60 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    {diff.icon}
                  </div>
                  <div>
                    <h5 className="font-sans font-semibold text-sm sm:text-base text-white mb-1 group-hover:text-[#00D2FF] transition-colors">
                      {diff.title}
                    </h5>
                    <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {diff.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Milestone Statistics Panel */}
        <div className="relative rounded-none bg-black/45 border border-white/5 shadow-2xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00D2FF]/50 to-[#E60000]/50" />
          
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center justify-center">
                <div className="mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="h-[2px] w-8 bg-[#00D2FF]/30 my-2 rounded-none" />
                <span className="font-sans font-semibold text-xs sm:text-sm text-gray-400 uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
