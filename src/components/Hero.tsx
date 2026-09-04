import React from 'react';
import { Calendar, MessageCircle, Sparkles, MapPin, Award, ShieldCheck, Clock } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barberData';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreCuts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreCuts }) => {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Image with Dark Vignette and Refined Grain */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=85"
          alt="GG Barbearia Interior e Cadeiras de Barbeiro Clássicas"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.38] contrast-110"
        />
        {/* Layered luxury dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/75 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#09090b]/40 to-[#09090b]" />
        {/* Ambient golden glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Content Container - Designed with rigid proportion guards for portrait/landscape rotation */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Location & Brand Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1c1c22]/90 border border-[#d4af37]/35 text-[#e5e5e9] text-xs uppercase tracking-widest font-semibold mb-6 shadow-md backdrop-blur-md">
          <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Santana de Parnaíba • São Paulo</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
        </div>

        {/* Impactful Headline requested by user */}
        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#fafafa] leading-[1.12] sm:leading-[1.1] mb-6">
          MUITO MAIS QUE UM CORTE.{' '}
          <span className="block mt-2 font-serif-luxury italic font-normal text-[#d4af37] tracking-normal">
            Uma Declaração de Postura e Estilo.
          </span>
        </h1>

        {/* Subtitle with refined contrast */}
        <p className="font-sans-body text-base sm:text-lg md:text-xl text-[#d1d1d6] max-w-2xl mx-auto font-normal leading-relaxed mb-8 sm:mb-10 px-2">
          A fusão entre a precisão cirúrgica da navalha e as técnicas contemporâneas de visagismo masculino. O seu momento de cuidado e presença em Santana de Parnaíba.
        </p>

        {/* PROMINENT BOOKING BUTTON (Bem fácil de visualizar, como pedido) */}
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-14">
          <button
            onClick={onOpenBooking}
            id="hero-primary-agendar-btn"
            className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#f1d374] to-[#caa42f] text-black font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-[0_0_30px_rgba(212,175,55,0.45)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer ring-2 ring-[#f5d77f]/40"
          >
            <Calendar className="w-5 h-5 text-black stroke-[2.5]" />
            <span>Agendar Horário Online</span>
            <Sparkles className="w-4 h-4 text-black animate-pulse" />
          </button>

          <button
            onClick={onExploreCuts}
            id="hero-secondary-ver-cortes-btn"
            className="w-full sm:w-auto px-7 py-4 sm:py-5 rounded-lg bg-[#18181b]/80 hover:bg-[#222227] border border-[#3f3f46] hover:border-[#d4af37]/60 text-[#f4f4f5] font-semibold text-sm sm:text-base uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2.5 backdrop-blur-sm cursor-pointer"
          >
            <span>Ver Nossos Cortes & Barba</span>
          </button>
        </div>

        {/* WhatsApp Quick Direct Link for Mobile & Desktop */}
        <a
          href={`https://wa.me/${BARBERSHOP_INFO.whatsappNumber}?text=Ol%C3%A1%20GG%20Barbearia!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20em%20Santana%20de%20Parna%C3%ADba.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#a1a1aa] hover:text-[#25D366] transition-colors mb-12 group"
          id="hero-whatsapp-direct-link"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
          <span>Prefere agendar direto pelo WhatsApp? <strong className="text-[#f4f4f5] underline underline-offset-4 decoration-[#25D366]">Clique aqui</strong></span>
        </a>

        {/* Feature Badges (3 key pillars) */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-[#27272a]/60 text-left">
          <div className="bg-[#121216]/70 border border-[#27272a] rounded-lg p-3.5 flex items-center gap-3 backdrop-blur-xs">
            <div className="w-9 h-9 rounded bg-[#d4af37]/10 flex items-center justify-center shrink-0 border border-[#d4af37]/30">
              <Award className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#fafafa] uppercase tracking-wide">Visagismo</h4>
              <p className="text-[11px] text-[#a1a1aa] leading-tight">Cortes sob medida para seu rosto</p>
            </div>
          </div>

          <div className="bg-[#121216]/70 border border-[#27272a] rounded-lg p-3.5 flex items-center gap-3 backdrop-blur-xs">
            <div className="w-9 h-9 rounded bg-[#d4af37]/10 flex items-center justify-center shrink-0 border border-[#d4af37]/30">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#fafafa] uppercase tracking-wide">Toalha Quente</h4>
              <p className="text-[11px] text-[#a1a1aa] leading-tight">Ritual completo de barboterapia</p>
            </div>
          </div>

          <div className="bg-[#121216]/70 border border-[#27272a] rounded-lg p-3.5 flex items-center gap-3 backdrop-blur-xs">
            <div className="w-9 h-9 rounded bg-[#d4af37]/10 flex items-center justify-center shrink-0 border border-[#d4af37]/30">
              <Clock className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#fafafa] uppercase tracking-wide">Pontualidade</h4>
              <p className="text-[11px] text-[#a1a1aa] leading-tight">Sem filas ou esperas abusivas</p>
            </div>
          </div>

          <div className="bg-[#121216]/70 border border-[#27272a] rounded-lg p-3.5 flex items-center gap-3 backdrop-blur-xs">
            <div className="w-9 h-9 rounded bg-[#d4af37]/10 flex items-center justify-center shrink-0 border border-[#d4af37]/30">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#fafafa] uppercase tracking-wide">Bebida Cortesia</h4>
              <p className="text-[11px] text-[#a1a1aa] leading-tight">Café expresso ou cerveja gelada</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
