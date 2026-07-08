import React from "react";
import { motion } from "motion/react";
import { 
  Grid, 
  Shield, 
  Construction, 
  Layers, 
  TrendingUp, 
  Wrench, 
  Hammer, 
  Building2, 
  Factory, 
  HardHat 
} from "lucide-react";

interface ServiceCardProps {
  key?: React.Key;
  title: string;
  description: string;
  icon: React.ReactNode;
  glowColor: "cyan" | "red";
}

function ServiceCard({ title, description, icon, glowColor }: ServiceCardProps) {
  const isCyan = glowColor === "cyan";
  const glowShadowClass = isCyan 
    ? "group-hover:shadow-[0_0_20px_rgba(0,210,255,0.2)]" 
    : "group-hover:shadow-[0_0_20px_rgba(230,0,0,0.2)]";
  const glowBorderClass = isCyan 
    ? "group-hover:border-[#00D2FF]/40" 
    : "group-hover:border-[#E60000]/40";
  const iconBgClass = isCyan 
    ? "bg-black/40 border-[#00D2FF]/20 text-[#00D2FF] group-hover:bg-[#00D2FF] group-hover:text-black" 
    : "bg-black/40 border-[#E60000]/20 text-[#E60000] group-hover:bg-[#E60000] group-hover:text-white";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`group relative rounded-none bg-[#121212] border border-white/5 p-6 sm:p-8 hover:bg-black/40 ${glowBorderClass} ${glowShadowClass} transition-all duration-500 overflow-hidden flex flex-col justify-between`}
    >
      {/* Backplate Metallic Reflex/Grid */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] via-transparent to-transparent pointer-events-none" />
      
      {/* Light glow point behind */}
      <div className={`absolute -top-12 -right-12 h-24 w-24 rounded-full blur-[40px] opacity-0 group-hover:opacity-40 transition-opacity duration-500 ${isCyan ? "bg-[#00D2FF]" : "bg-[#E60000]"}`} />

      <div>
        {/* Animated Icon Container */}
        <div className={`h-12 w-12 rounded-none border flex items-center justify-center mb-6 transition-all duration-500 ${iconBgClass}`}>
          <div className="group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-sans font-bold text-lg sm:text-xl text-white mb-3 group-hover:text-white transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Micro-detail highlight bar at bottom */}
      <div className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 ${isCyan ? "bg-[#00D2FF]" : "bg-[#E60000]"}`} />
    </motion.div>
  );
}

export default function Services() {
  const servicesList = [
    {
      title: "Portões e Grades",
      description: "Portões automáticos e manuais de alto padrão, grades de proteção com designs personalizados e acabamentos finos de alta segurança.",
      icon: <Grid size={22} />,
      glowColor: "cyan" as const,
    },
    {
      title: "Corrimãos e Guarda-Corpos",
      description: "Guarda-corpos e corrimãos em aço inox escovado ou polido, com ou sem vidro integrado, garantindo acessibilidade, beleza e proteção estrutural.",
      icon: <Shield size={22} />,
      glowColor: "red" as const,
    },
    {
      title: "Estruturas Metálicas",
      description: "Planejamento, dimensionamento e instalação de pilares, vigas e coberturas metálicas robustas para edifícios residenciais e comerciais.",
      icon: <Construction size={22} />,
      glowColor: "cyan" as const,
    },
    {
      title: "Mezaninos",
      description: "Ampliação de espaços úteis para galpões, garagens, lojas ou depósitos com projetos estruturais em aço super-resistentes e seguros.",
      icon: <Layers size={22} />,
      glowColor: "red" as const,
    },
    {
      title: "Escadas Metálicas",
      description: "Escadas retas, em caracol, marinheiro ou em L, combinando design arquitetônico moderno com soldas impecáveis e alta durabilidade.",
      icon: <TrendingUp size={22} />,
      glowColor: "cyan" as const,
    },
    {
      title: "Manutenção em Inox",
      description: "Restauração de superfícies oxidadas, remoção de ferrugem em áreas litorâneas, polimento de corrimãos e revitalização estética completa do aço inox.",
      icon: <Wrench size={22} />,
      glowColor: "red" as const,
    },
    {
      title: "Manutenção em Ferro",
      description: "Reparos estruturais, soldagem de reforço, tratamento anticorrosivo avançado (zarcão e galvanização a frio) e pintura protetora para estruturas de ferro.",
      icon: <Hammer size={22} />,
      glowColor: "cyan" as const,
    },
    {
      title: "Serviços para Condomínios",
      description: "Contratos de manutenção, portões coletivos reforçados, bicicletários, lixeiras em inox, gradis e portas de acesso com automação integrada.",
      icon: <Building2 size={22} />,
      glowColor: "red" as const,
    },
    {
      title: "Serviços para Empresas",
      description: "Fabricação sob medida de balcões industriais, prateleiras reforçadas, proteções de máquinas, carrinhos organizadores e fachadas comerciais.",
      icon: <Factory size={22} />,
      glowColor: "cyan" as const,
    },
    {
      title: "Serviços para Obras",
      description: "Suporte completo para engenheiros e construtoras, fornecendo peças estruturais pré-fabricadas sob medida com laudos e prazos rigorosos.",
      icon: <HardHat size={22} />,
      glowColor: "red" as const,
    },
  ];

  return (
    <section id="servicos" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background neon glows */}
      <div className="absolute top-1/3 left-[-150px] w-96 h-96 rounded-full bg-[#00D2FF]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-[-150px] w-96 h-96 rounded-full bg-[#E60000]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#E60000]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#E60000] font-semibold">Nossas Soluções</span>
            <span className="w-8 h-[2px] bg-[#E60000]" />
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-4">
            Especialidades em Inox e Ferro
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
            Da serralheria artística residencial aos grandes projetos estruturais industriais, unimos precisão técnica, segurança rigorosa e acabamento artesanal refinado.
          </p>
        </div>

        {/* Services Grid (10 Columns or Modular Bento Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {servicesList.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              glowColor={service.glowColor}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
