import React from 'react';
import { Scissors, MapPin, Phone, Instagram, Clock, ArrowUp } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barberData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070709] border-t border-[#1e1e24] pt-16 pb-24 sm:pb-16 px-4 sm:px-6 lg:px-8 text-[#a1a1aa] text-xs">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#141418] border border-[#d4af37]/40 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-[#d4af37]" />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-wider text-[#fafafa] block">
                  GG <span className="text-[#d4af37]">BARBEARIA</span>
                </span>
                <span className="text-[10px] tracking-widest text-[#71717a] uppercase font-semibold">
                  Santana de Parnaíba - SP
                </span>
              </div>
            </div>

            <p className="text-xs text-[#8f8f99] leading-relaxed">
              Inspirada no conceito de grooming de alto padrão. Especialistas em degradê navalhado, barboterapia relaxante com toalha quente e visagismo masculino.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://instagram.com/${BARBERSHOP_INFO.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#141418] border border-[#27272a] hover:border-[#d4af37] text-[#d4d4d8] hover:text-[#d4af37] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${BARBERSHOP_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#141418] border border-[#27272a] hover:border-[#25D366] text-[#d4d4d8] hover:text-[#25D366] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Highlights */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-[#fafafa] uppercase tracking-wider">
              Cortes & Procedimentos
            </h4>
            <ul className="space-y-2 text-[#8f8f99]">
              <li>Degradê Navalhado (Skin Fade)</li>
              <li>Corte Social Clássico / Executivo</li>
              <li>Barboterapia com Toalha Quente</li>
              <li>Alinhamento e Desenho de Barba</li>
              <li>Pigmentação & Camuflagem de Fios</li>
              <li>Combo Master GG (Cabelo + Barba)</li>
              <li>Corte Infantil Estilizado</li>
            </ul>
          </div>

          {/* Col 3: Location */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-[#fafafa] uppercase tracking-wider">
              Localização em SP
            </h4>
            <div className="space-y-2 text-[#8f8f99]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{BARBERSHOP_INFO.address}</span>
              </div>
              <p className="text-[11px] text-[#71717a] pl-6">
                {BARBERSHOP_INFO.reference}
              </p>
              <div className="flex items-center gap-2 pt-2">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span className="text-[#fafafa] font-semibold">{BARBERSHOP_INFO.phoneDisplay}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Hours & Top button */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-[#fafafa] uppercase tracking-wider">
              Horários de Atendimento
            </h4>
            <div className="space-y-2 text-[#8f8f99]">
              {BARBERSHOP_INFO.hours.map((h, i) => (
                <div key={i} className="flex justify-between border-b border-[#18181f] pb-1.5">
                  <span>{h.days}:</span>
                  <span className="text-[#fafafa] font-medium">{h.time}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={scrollToTop}
                className="w-full py-2.5 rounded-lg bg-[#141419] hover:bg-[#202029] border border-[#272730] text-[#d4af37] font-semibold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Voltar ao Topo</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom micro-bar */}
        <div className="pt-8 border-t border-[#181820] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#555560]">
          <p>
            &copy; {new Date().getFullYear()} GG Barbearia. Todos os direitos reservados. Santana de Parnaíba - SP.
          </p>
          <p className="flex items-center gap-1">
            <span>Inspirado em conceito de barbearia contemporânea e visagismo masculino.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
