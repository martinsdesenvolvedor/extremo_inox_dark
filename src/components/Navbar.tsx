import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { NavLink } from "../types";
import { Menu, X } from "lucide-react";

const NAV_LINKS: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "projetos", label: "Projetos" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "clientes", label: "Clientes" },
  { id: "contato", label: "Contato" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Monitor scroll for glassmorphism styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor intersection of sections to highlight active links
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -60% 0px", // Trigger when section occupies the upper middle part of screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      NAV_LINKS.forEach((link) => {
        const el = document.getElementById(link.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      setIsMobileMenuOpen(false);
      const navbarOffset = 80; // height of navbar
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      // Fallback state update
      setActiveSection(id);
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo on Left */}
          <div className="flex-shrink-0 cursor-pointer" onClick={(e) => {
            const homeEl = document.getElementById("home");
            if (homeEl) {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setActiveSection("home");
            }
          }}>
            <Logo className="h-10 sm:h-12 md:h-14" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavLinkClick(e, link.id)}
                  className={`relative px-4 py-2 font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 rounded-md ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <div
                      className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-cyan-400 shadow-[0_0_10px_#00d2ff]"
                      style={{ transition: "all 0.3s ease" }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#contato"
              onClick={(e) => handleNavLinkClick(e, "contato")}
              className="px-5 py-2.5 rounded-full font-sans font-semibold text-xs uppercase tracking-widest text-white border border-cyan-400/30 hover:border-cyan-400 bg-cyan-950/20 hover:bg-cyan-950/40 shadow-[0_0_15px_rgba(0,210,255,0.1)] hover:shadow-[0_0_20px_rgba(0,210,255,0.3)] transition-all duration-300"
            >
              Orçamento Rápido
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div
        className={`lg:hidden fixed top-[73px] left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-[500px] opacity-100 py-6" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="px-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavLinkClick(e, link.id)}
                className={`block px-4 py-3 rounded-lg text-base font-medium uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400 pl-3 shadow-[inset_4px_0_12px_rgba(0,210,255,0.15)]"
                    : "text-gray-400 hover:bg-white/5 hover:text-white pl-4"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-4 px-4">
            <a
              href="#contato"
              onClick={(e) => handleNavLinkClick(e, "contato")}
              className="block w-full py-3 text-center rounded-lg font-sans font-bold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-[0_0_15px_rgba(255,30,39,0.3)] transition-all duration-300"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
