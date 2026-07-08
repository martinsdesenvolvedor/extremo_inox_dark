import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TestimonialItem } from "../types";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test1",
    name: "Mariana Alencar",
    role: "Arquiteta de Interiores Premium",
    company: "Alencar & Co. Arquitetura",
    rating: 5,
    text: "Trabalhar com a Extremo Inox é a garantia de que meu projeto será executado exatamente como desenhei. O acabamento das soldas no inox é impecável, invisível ao toque. Eles entendem a exigência do mercado de luxo de Balneário Camboriú.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test2",
    name: "Eng. Ricardo Mendes",
    role: "Diretor de Obras",
    company: "Mendes & Empreendimentos",
    rating: 5,
    text: "Contratamos a Extremo Inox para fabricar e instalar todas as estruturas metálicas de mezaninos e guarda-corpos do nosso novo centro empresarial. Cumpriram o cronograma à risca, entregaram laudos técnicos de segurança estrutural e as peças possuem precisão milimétrica.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test3",
    name: "Dr. Roberto Silveira",
    role: "Proprietário de Cobertura Duplex",
    company: "Condomínio Sea Tower",
    rating: 5,
    text: "O portão de entrada e a escada helicoidal em inox da minha cobertura foram feitos pela Extremo Inox. O design ficou simplesmente maravilhoso, moderno e resistente à maresia da praia. O atendimento pós-venda deles e a manutenção preventiva são nota 10.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 150 : -150,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 150 : -150,
      opacity: 0,
      scale: 0.95
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const currentTestimonial = TESTIMONIALS_DATA[currentIndex];

  return (
    <section id="depoimentos" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Visual steel structure details */}
      <div className="absolute right-[-100px] top-1/4 w-[300px] h-[300px] rounded-full bg-[#E60000]/5 blur-[100px] pointer-events-none" />
      <div className="absolute left-[-100px] bottom-1/4 w-[300px] h-[300px] rounded-full bg-[#00D2FF]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#E60000]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#E60000] font-semibold">Depoimentos</span>
            <span className="w-8 h-[2px] bg-[#E60000]" />
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-4">
            O que nossos clientes estão falando
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
            A satisfação absoluta de nossos parceiros comerciais e clientes residenciais é o reflexo direto de nossa obsessão pela precisão e qualidade.
          </p>
        </div>

        {/* Testimonials Slider Shell */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          <div className="relative min-h-[350px] sm:min-h-[280px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.25 }
                }}
                className="w-full rounded-none bg-[#121212] border border-white/10 p-8 sm:p-12 shadow-2xl relative overflow-hidden"
              >
                {/* Decorative Giant quote mark */}
                <div className="absolute top-6 right-8 text-white/[0.03] select-none pointer-events-none">
                  <Quote size={120} className="stroke-[1px]" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
                  {/* Photo Profile */}
                  <div className="flex-shrink-0 relative">
                    {/* Glow outline square */}
                    <div className="absolute -inset-1 rounded-none bg-gradient-to-tr from-[#00D2FF] to-[#E60000] opacity-30 blur-sm" />
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      className="relative h-20 w-20 rounded-none object-cover border-2 border-black"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Testimonial Core Body */}
                  <div className="flex-1 text-center md:text-left">
                    {/* Stars */}
                    <div className="flex items-center justify-center md:justify-start gap-1 mb-4 text-[#00D2FF]">
                      {Array.from({ length: currentTestimonial.rating }).map((_, starIdx) => (
                        <Star key={starIdx} size={16} fill="currentColor" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="font-sans text-sm sm:text-base text-gray-300 italic leading-relaxed mb-6">
                      "{currentTestimonial.text}"
                    </p>

                    {/* Metadata */}
                    <div>
                      <h4 className="font-sans font-black text-base text-white">
                        {currentTestimonial.name}
                      </h4>
                      <span className="block font-mono text-xs text-[#00D2FF] uppercase tracking-wider mt-0.5 font-bold">
                        {currentTestimonial.role} — <strong className="text-slate-400 font-normal">{currentTestimonial.company}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Side Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-8 z-20">
            <button
              onClick={handlePrev}
              className="h-12 w-12 rounded-none bg-black/80 border border-white/10 hover:border-[#00D2FF] text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-8 z-20">
            <button
              onClick={handleNext}
              className="h-12 w-12 rounded-none bg-black/80 border border-white/10 hover:border-[#00D2FF] text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Slider Pagination Dots */}
          <div className="flex justify-center items-center gap-2.5 mt-8">
            {TESTIMONIALS_DATA.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 transition-all duration-300 rounded-none cursor-pointer ${
                  index === currentIndex
                    ? "w-8 bg-[#00D2FF] shadow-[0_0_8px_rgba(0,210,255,0.4)]"
                    : "w-2 bg-gray-700 hover:bg-gray-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
