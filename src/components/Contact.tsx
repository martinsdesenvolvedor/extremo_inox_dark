import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, Send, MessageSquareCode, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate premium server transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  // Direct WhatsApp redirection with prefilled form details
  const handleSendToWhatsApp = () => {
    const text = `Olá! Gostaria de solicitar um orçamento para a Extremo Inox.%0A%0A*Nome:* ${formData.name}%0A*Telefone:* ${formData.phone}%0A*E-mail:* ${formData.email}%0A*Mensagem:* ${formData.message}`;
    window.open(`https://wa.me/5547991698900?text=${text}`, "_blank");
    setShowSuccessModal(false);
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section id="contato" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Structural visual background beams */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-[#00D2FF]/5 blur-[150px] pointer-events-none" />
      <div className="absolute left-0 top-0 w-[400px] h-[400px] rounded-full bg-[#E60000]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#00D2FF]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D2FF] font-semibold">Orçamento Grátis</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Fale Conosco e <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60000] via-red-500 to-[#E60000] drop-shadow-[0_0_10px_rgba(230,0,0,0.15)]">Inicie Seu Projeto</span>
          </h2>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Info Cards & Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h3 className="font-sans font-black text-2xl text-white uppercase tracking-wider mb-2">
                Canais de Atendimento
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-sm">
                Entre em contato direto por telefone, WhatsApp ou e-mail. Visite-nos ou solicite uma visita técnica em Balneário Camboriú e região.
              </p>

              {/* Informational Cards */}
              <div className="grid grid-cols-1 gap-4">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/5547991698900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-5 rounded-none bg-white/[0.01] border border-white/5 hover:border-emerald-500/30 hover:bg-emerald-950/10 group transition-all duration-300"
                >
                  <div className="h-12 w-12 rounded-none bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest font-semibold">WhatsApp</span>
                    <span className="block font-sans font-black text-base sm:text-lg text-white group-hover:text-emerald-400 transition-colors">
                      (47) 99169-8900
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:extremo.inox@gmail.com"
                  className="flex items-center gap-5 p-5 rounded-none bg-white/[0.01] border border-white/5 hover:border-[#00D2FF]/30 hover:bg-cyan-950/10 group transition-all duration-300"
                >
                  <div className="h-12 w-12 rounded-none bg-cyan-950/30 border border-[#00D2FF]/20 text-[#00D2FF] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest font-semibold">E-mail Comercial</span>
                    <span className="block font-sans font-black text-base sm:text-lg text-white group-hover:text-[#00D2FF] transition-colors">
                      extremo.inox@gmail.com
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-5 p-5 rounded-none bg-white/[0.01] border border-white/5 group transition-all">
                  <div className="h-12 w-12 rounded-none bg-red-950/30 border border-[#E60000]/20 text-[#E60000] flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Localização</span>
                    <span className="block font-sans font-black text-base sm:text-lg text-white">
                      Balneário Camboriú - SC
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="relative rounded-none overflow-hidden border border-white/10 shadow-2xl h-64 sm:h-80 group">
              <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-500" />
              {/* Balneário Camboriú Map Iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56903.027967911765!2d-48.65313936044773!3d-26.993427301019672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95031b2ff6df8645%3A0xc3cbfe4337ba5c4e!2sBalne%C3%A1rio%20Cambori%C3%BA%2C%20SC!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                className="w-full h-full border-0 grayscale invert opacity-75 group-hover:grayscale-0 group-hover:invert-0 group-hover:opacity-100 transition-all duration-700"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title="Localização da Extremo Inox em Balneário Camboriú"
              />
            </div>
          </div>

          {/* Right Column: Premium Estimation Form */}
          <div className="lg:col-span-7">
            <div className="relative rounded-none bg-[#121212] border border-white/10 p-8 sm:p-10 shadow-2xl overflow-hidden h-full flex flex-col justify-center">
              <div 
                className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(90deg, #333 1px, transparent 1px), linear-gradient(#333 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <div className="relative z-10">
                <h3 className="font-sans font-black text-2xl text-white mb-2">
                  Solicite Orçamento Sem Compromisso
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-400 mb-8 leading-relaxed">
                  Preencha os dados abaixo. Nossa equipe técnica analisará suas necessidades e retornará o contato o mais rápido possível.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div className="relative group">
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Seu nome completo *"
                      className="w-full bg-black/60 border border-white/10 hover:border-white/20 focus:border-[#00D2FF] rounded-none px-5 py-4 font-sans text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all duration-300"
                    />
                  </div>

                  {/* Dual row fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone field */}
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Telefone / WhatsApp *"
                        className="w-full bg-black/60 border border-white/10 hover:border-white/20 focus:border-[#00D2FF] rounded-none px-5 py-4 font-sans text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all duration-300"
                      />
                    </div>

                    {/* Email field */}
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Seu melhor e-mail *"
                        className="w-full bg-black/60 border border-white/10 hover:border-white/20 focus:border-[#00D2FF] rounded-none px-5 py-4 font-sans text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="relative">
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Descreva o seu projeto (ex: guarda-corpo em inox para sacada de 6 metros, portão basculante em ferro, escada metálica interna...)"
                      className="w-full bg-black/60 border border-white/10 hover:border-white/20 focus:border-[#00D2FF] rounded-none px-5 py-4 font-sans text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full py-4 rounded-none font-sans font-bold text-sm uppercase tracking-widest text-white bg-[#E60000] hover:bg-[#ff1a1a] shadow-[0_0_15px_rgba(230,0,0,0.3)] hover:shadow-[0_0_25px_rgba(230,0,0,0.5)] transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {/* Hover metallic highlight shine overlay */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    
                    {isSubmitting ? (
                      <span className="animate-pulse">Enviando dados...</span>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Solicitar Orçamento</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

        {/* Success Modal Dialogue */}
        <AnimatePresence>
          {showSuccessModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                onClick={() => setShowSuccessModal(false)}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="relative max-w-md w-full bg-[#121212] rounded-none border border-white/15 p-8 text-center shadow-2xl z-10"
              >
                <div className="h-16 w-16 rounded-none bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>

                <h3 className="font-sans font-black text-2xl text-white mb-3">
                  Mensagem Recebida!
                </h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed mb-8">
                  Obrigado, <strong>{formData.name}</strong>! Recebemos sua solicitação com sucesso. Para acelerar seu atendimento, clique no botão abaixo para nos enviar as mesmas informações diretamente no WhatsApp.
                </p>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleSendToWhatsApp}
                    className="w-full py-4 rounded-none font-sans font-bold text-xs uppercase tracking-widest text-white bg-[#E60000] hover:bg-[#ff1a1a] shadow-[0_4px_15px_rgba(16,185,129,0.3)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquareCode size={16} />
                    <span>Enviar via WhatsApp</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowSuccessModal(false);
                      setFormData({ name: "", phone: "", email: "", message: "" });
                    }}
                    className="w-full py-3.5 rounded-none font-sans font-bold text-xs uppercase tracking-widest text-gray-400 hover:text-white border border-white/5 hover:bg-white/5 transition-all duration-300 cursor-pointer"
                  >
                    Fechar Janela
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
