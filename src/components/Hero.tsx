import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Hammer, Sparkles, Shield, ArrowRight } from "lucide-react";

// Register ScrollTrigger plugin for GSAP animations
gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonGroupRef = useRef<HTMLDivElement>(null);
  const beamLeftRef = useRef<SVGSVGElement>(null);
  const beamRightRef = useRef<SVGSVGElement>(null);
  const gridMeshRef = useRef<HTMLDivElement>(null);

  // GSAP Parallax and Reveal Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background grid scaling and fade on scroll
      gsap.to(gridMeshRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 100,
        opacity: 0.15,
        scale: 1.05,
      });

      // Left structural steel beam parallax (moves faster down)
      gsap.to(beamLeftRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 180,
        rotate: -8,
        opacity: 0.4,
      });

      // Right structural steel beam parallax (moves faster down, rotates slightly)
      gsap.to(beamRightRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: -120,
        rotate: 12,
        opacity: 0.3,
      });

      // Smooth revealing of text elements using GSAP for cinematic timing
      const tl = gsap.timeline();
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 40, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
          "-=0.8"
        )
        .fromTo(
          buttonGroupRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        );
    }, containerRef);

    return () => ctx.revert(); // clean up GSAP animations on unmount
  }, []);

  const handleScrollToSection = (id: string) => {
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

  // Create array of random sparks for the welding animation
  const sparks = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: `${Math.random() * 100}%`,
    bottom: `${Math.random() * 20}%`,
    delay: Math.random() * 8,
    duration: Math.random() * 5 + 3,
    color: Math.random() > 0.5 ? "rgba(0, 210, 255, 0.8)" : "rgba(255, 144, 0, 0.8)",
  }));

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden pt-16"
    >
      {/* 1. DEEP BACKGROUND INDUSTRIAL LINEAR GRID */}
      <div
        ref={gridMeshRef}
        className="absolute inset-0 opacity-[0.25] pointer-events-none z-0"
        style={{
          backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* 2. CHROME MESH DESIGN (Diagonal metal accent strip in background) */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none z-0" />

      {/* 3. NEON LIGHT FLARES (Glows representing welding light & metal reflections) */}
      {/* Left blue tech glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#00D2FF]/5 blur-[150px] pointer-events-none animate-pulse duration-[8000ms] z-0" />
      {/* Right red action glow */}
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-[#E60000]/5 blur-[150px] pointer-events-none animate-pulse duration-[6000ms] z-0" />
      {/* Center ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-slate-900/15 blur-[120px] pointer-events-none z-0" />

      {/* 4. DISCRETE SMOKE / FOG OVERLAYS */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none select-none z-10 opacity-40 mix-blend-screen bg-gradient-to-t from-[#050505] via-black/20 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 mix-blend-color-dodge opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-gradient-to-tr from-cyan-950/10 via-slate-900/15 to-transparent blur-[100px] animate-pulse" />
      </div>

      {/* 5. HOT WELDING SPARKS (Partículas em suspensão) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {sparks.map((spark) => (
          <motion.div
            key={spark.id}
            className="absolute rounded-full"
            style={{
              width: spark.size,
              height: spark.size,
              left: spark.left,
              bottom: spark.bottom,
              backgroundColor: spark.color,
              boxShadow: `0 0 ${spark.size * 3}px ${spark.color}`,
            }}
            animate={{
              y: [-20, -1000],
              x: [0, Math.sin(spark.id) * 60],
              opacity: [0, 1, 1, 0.4, 0],
              scale: [1, 1.5, 1, 0.5],
            }}
            transition={{
              duration: spark.duration,
              repeat: Infinity,
              delay: spark.delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* 6. FLOATING STRUCTURAL METALLIC ELEMENTS (Left & Right Beams) */}
      {/* Left heavy beam */}
      <svg
        ref={beamLeftRef}
        viewBox="0 0 100 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-[-50px] md:left-[-20px] top-[10%] w-24 md:w-40 h-[600px] text-slate-800/20 opacity-30 pointer-events-none z-10 transform -rotate-12"
      >
        <path d="M10 0 H90 V600 H10 Z" fill="#111" opacity="0.3" />
        <path d="M10 0 L90 50 M10 100 L90 150 M10 200 L90 250 M10 300 L90 350 M10 400 L90 450 M10 500 L90 550" stroke="#333" strokeWidth="4" />
        <path d="M90 0 L10 50 M90 100 L10 150 M90 200 L10 250 M90 300 L10 350 M90 400 L10 450 M90 500 L10 550" stroke="#333" strokeWidth="4" />
      </svg>

      {/* Right clean laser beam / architectural rod */}
      <svg
        ref={beamRightRef}
        viewBox="0 0 100 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute right-[-40px] md:right-10 top-[20%] w-16 md:w-32 h-[700px] text-slate-700/20 opacity-20 pointer-events-none z-10 transform rotate-6"
      >
        <rect x="35" y="0" width="30" height="800" rx="0" fill="#0c0c0c" stroke="#222" strokeWidth="2" />
        <circle cx="50" cy="150" r="10" fill="#00D2FF" opacity="0.3" filter="blur(4px)" />
        <circle cx="50" cy="450" r="10" fill="#E60000" opacity="0.3" filter="blur(4px)" />
      </svg>

      {/* 7. FOREGROUND CONTENT & TEXT COHESION */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 flex flex-col items-center">
        {/* Upper Micro-Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 mb-8 shadow-[0_0_15px_rgba(0,210,255,0.1)] rounded-sm"
        >
          <div className="w-2 h-2 rounded-full bg-[#00D2FF] animate-pulse" />
          <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 font-bold">
            Serralheria de Alto Padrão em Balneário Camboriú
          </span>
        </motion.div>

        {/* Main Display Headline */}
        <h1
          ref={titleRef}
          className="font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-6 max-w-5xl leading-[1.05]"
        >
          Soluções em Serralheria com{" "}
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
            Qualidade
          </span>
          ,{" "}
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] via-sky-400 to-blue-500 font-black">
            Precisão
          </span>{" "}
          e{" "}
          <span className="relative inline-block text-[#00D2FF] font-black drop-shadow-[0_0_15px_rgba(0,210,255,0.3)]">
            PREMIUM.
          </span>
        </h1>

        {/* Cinematic Subtitle */}
        <p
          ref={subtitleRef}
          className="font-sans font-normal text-base sm:text-xl text-gray-400 max-w-3xl mb-12 leading-relaxed"
        >
          Projetos sob medida em <strong className="text-[#00D2FF]">inox</strong> e{" "}
          <strong className="text-[#E60000]">ferro</strong> desenvolvidos com excelência
          tecnológica para residências, condomínios de luxo, empresas e grandes obras de engenharia.
        </p>

        {/* CTA Buttons */}
        <div
          ref={buttonGroupRef}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => handleScrollToSection("contato")}
            className="group relative w-full sm:w-auto px-10 py-4 font-sans font-bold text-xs uppercase tracking-widest text-white bg-[#E60000] hover:bg-[#ff1a1a] shadow-[0_0_20px_rgba(230,0,0,0.3)] transform hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex items-center justify-center gap-2 rounded-none"
          >
            {/* Glossy overlay reflection */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span>Solicitar Orçamento</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollToSection("projetos")}
            className="w-full sm:w-auto px-10 py-4 font-sans font-bold text-xs uppercase tracking-widest text-white border border-white/20 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 rounded-none"
          >
            Ver Nossos Projetos
          </button>
        </div>

        {/* Floating Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 font-mono text-[10px] text-gray-500 uppercase tracking-widest"
        >
          <div className="flex items-center gap-1.5">
            <Shield size={12} className="text-[#00D2FF]" /> ACABAMENTO IMPECÁVEL
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex items-center gap-1.5">
            <Hammer size={12} className="text-[#E60000]" /> MATERIAIS DE ALTA QUALIDADE
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-[#00D2FF] animate-pulse" /> EQUIPE ESPECIALIZADA
          </div>
        </motion.div>
      </div>

      {/* Floating UI Decorative Elements from Geometric Balance theme */}
      <div className="absolute top-[400px] left-0 h-1 w-24 bg-[#E60000] hidden lg:block z-20"></div>
      <div className="absolute top-[410px] left-0 h-px w-32 bg-white/20 hidden lg:block z-20"></div>
    </section>
  );
}
