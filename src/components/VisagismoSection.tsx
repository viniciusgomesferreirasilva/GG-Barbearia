import React from 'react';
import { Compass, Flame, Smile, CheckCircle2 } from 'lucide-react';

interface VisagismoSectionProps {
  onOpenBooking: () => void;
}

export const VisagismoSection: React.FC<VisagismoSectionProps> = ({ onOpenBooking }) => {
  const pillars = [
    {
      icon: Compass,
      title: 'Geometria Craniana & Ângulos',
      desc: 'Avaliamos a estrutura óssea do seu crânio, linha da mandíbula e proporções para encontrar a altura ideal do degradê ou volume superior.',
    },
    {
      icon: Smile,
      title: 'Alinhamento com seu Estilo de Vida',
      desc: 'Seja você um executivo que precisa de sobriedade formal ou adepto de um visual moderno e despojado, seu corte deve expressar sua autoridade natural.',
    },
    {
      icon: Flame,
      title: 'Barboterapia Sensorial',
      desc: 'A toalha quente prepara a derme, dilata os poros e amacia os fios mais grossos com óleos essenciais, permitindo que a navalha deslize sem atrito.',
    },
  ];

  return (
    <section id="visagismo" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#09090c] relative overflow-hidden">
      {/* Background accent line */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Luxury Framing */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-[#d4af37]/30 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
              <img
                src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1000&q=80"
                alt="Navalha e Toalha Quente na GG Barbearia"
                className="w-full h-[460px] object-cover filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Floating quote badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#141419]/90 backdrop-blur-md border border-[#2d2d34]">
                <p className="font-serif-luxury italic text-sm text-[#e4e4e7] mb-1">
                  "O verdadeiro corte não segue apenas a moda, ele traduz quem você é."
                </p>
                <span className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-wider block">
                  GG Barbearia Concept
                </span>
              </div>
            </div>

            {/* Decorative background outline */}
            <div className="hidden sm:block absolute -top-4 -left-4 w-full h-full rounded-2xl border border-[#d4af37]/15 -z-10" />
          </div>

          {/* Right Column: Concept explanation */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1c22] border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest mb-4">
              <span>O Padrão GG Barbearia</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#fafafa] leading-tight mb-6">
              VISAGISMO & CUIDADO MASCULINO DE{' '}
              <span className="gold-gradient-text font-serif-luxury italic font-normal">
                Alto Padrão
              </span>
            </h2>

            <p className="font-sans-body text-sm sm:text-base text-[#a1a1aa] leading-relaxed mb-8">
              Inspirados nas barbearias mais conceituadas de São Paulo, na GG Barbearia em Santana de Parnaíba cada atendimento é um momento de desconexão da rotina e valorização da sua imagem. Não somos apenas executores de máquina: estudamos proporções para entregar o corte que mais valoriza seus traços.
            </p>

            {/* 3 Pillars */}
            <div className="space-y-5 mb-8">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#121217] border border-[#222228] hover:border-[#d4af37]/40 transition-colors flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm sm:text-base font-bold text-[#fafafa] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Checklist & CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#202026]">
              <div className="flex items-center gap-2 text-xs text-[#d4d4d8]">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                <span>Atendimento exclusivo com hora marcada</span>
              </div>

              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-lg bg-[#d4af37] hover:bg-[#f0cf65] text-black text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer self-start sm:self-auto"
              >
                Viver a Experiência
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
