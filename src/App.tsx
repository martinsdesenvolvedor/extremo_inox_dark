/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Clients from "./components/Clients";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  // Inject SEO metadata and dynamic page titles at client runtime
  useEffect(() => {
    document.title = "Extremo Inox | Serralheria Premium em Balneário Camboriú";
    
    // Add custom font link dynamically if not already present
    const fontLink = document.createElement("link");
    fontLink.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800;900&display=swap";
    fontLink.rel = "stylesheet";
    document.head.appendChild(fontLink);

    return () => {
      document.head.removeChild(fontLink);
    };
  }, []);

  return (
    <div className="bg-[#050505] text-slate-100 min-h-screen selection:bg-[#00D2FF] selection:text-black overflow-x-hidden antialiased">
      {/* Fixed global components */}
      <Navbar />
      <WhatsAppButton />

      {/* Main landing sections */}
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Testimonials />
        <Clients />
        <Contact />
      </main>

      {/* Elegant footer */}
      <Footer />
    </div>
  );
}

