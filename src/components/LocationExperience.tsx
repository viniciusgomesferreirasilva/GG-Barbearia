import React from 'react';
import { MapPin, Clock, Phone, Navigation, Coffee, Beer, Wifi, Car, Shield, Sparkles } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barberData';

interface LocationExperienceProps {
  onOpenBooking: () => void;
}

export const LocationExperience: React.FC<LocationExperienceProps> = ({ onOpenBooking }) => {
  const amenitiesList = [
    { icon: Coffee, title: 'Café Expresso Nespresso', desc: 'Cortesia para todos os clientes' },
    { icon: Beer, title: 'Cerveja Artesanal Gelada', desc: 'Aprecie enquanto aguarda seu momento' },
    { icon: Sparkles, title: 'Toalha Quente & Aromas', desc: 'Relaxamento profundo na barboterapia' },
    { icon: Car, title: 'Estacionamento Grátis', desc: 'Vagas exclusivas na porta do local' },
    { icon: Wifi, title: 'Wi-Fi de Alta Velocidade', desc: 'Ideal para quem precisa trabalhar' },
    { icon: Shield, title: 'Higiene & Biossegurança', desc: 'Lâminas e materiais 100% esterilizados' },
  ];

  return (
    <section id="localizacao" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#09090c] relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181b] border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>Santana de Parnaíba - SP</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#fafafa] tracking-tight mb-4">
            LOCALIZAÇÃO PRIVILEGIADA &{' '}
            <span className="gold-gradient-text font-serif-luxury italic font-normal">
              Conforto Absoluto
            </span>
          </h2>

          <p className="font-sans-body text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
            Fácil acesso para moradores de Santana de Parnaíba, Alphaville, Fazendinha, Tamboré e região da grande São Paulo.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Address & Hours Card */}
          <div className="lg:col-span-5 bg-[#121217] rounded-2xl border border-[#26262e] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[#202026]">
                <div className="w-12 h-12 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#fafafa]">GG Barbearia Parnaíba</h3>
                  <p className="text-xs text-[#d4af37] font-medium">São Paulo • Santana de Parnaíba</p>
                </div>
              </div>

              {/* Exact Address */}
              <div className="space-y-4 mb-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#71717a] block mb-1">
                    Endereço Completo:
                  </span>
                  <p className="text-sm sm:text-base text-[#e4e4e7] font-medium">
                    {BARBERSHOP_INFO.address}
                  </p>
                  <p className="text-xs text-[#a1a1aa] mt-1">
                    Ref.: {BARBERSHOP_INFO.reference}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1e1e24]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#71717a] block mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Horários de Atendimento:</span>
                  </span>
                  <div className="space-y-1.5 text-xs sm:text-sm">
                    {BARBERSHOP_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-[#d4d4d8]">
                        <span>{h.days}</span>
                        <strong className="text-[#fafafa] font-semibold">{h.time}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1e1e24]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#71717a] block mb-1">
                    Contato Direto:
                  </span>
                  <div className="flex items-center gap-2 text-sm text-[#e4e4e7]">
                    <Phone className="w-4 h-4 text-[#d4af37]" />
                    <span>{BARBERSHOP_INFO.phoneDisplay}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#202026]">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  BARBERSHOP_INFO.name + ' ' + BARBERSHOP_INFO.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-lg bg-[#1c1c22] hover:bg-[#25252e] border border-[#33333d] hover:border-[#d4af37] text-[#fafafa] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                id="btn-como-chegar"
              >
                <Navigation className="w-4 h-4 text-[#d4af37]" />
                <span>Abrir no Google Maps / Waze</span>
              </a>

              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 rounded-lg bg-[#d4af37] hover:bg-[#edd072] text-black text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Agendar Minha Visita</span>
              </button>
            </div>
          </div>

          {/* Amenities & Atmosphere (Right Column) */}
          <div className="lg:col-span-7 bg-[#121217] rounded-2xl border border-[#26262e] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#fafafa] mb-2">
                O que você encontra na GG Barbearia
              </h3>
              <p className="text-xs sm:text-sm text-[#a1a1aa] mb-6">
                Mais do que cuidar do visual, seu momento de desacelerar em um ambiente pensado em cada detalhe.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {amenitiesList.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#17171e] border border-[#22222a] flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#d4af37]" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#fafafa] mb-0.5">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-[#a1a1aa] leading-tight">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual reassurance banner */}
            <div className="mt-8 p-4 rounded-xl bg-[#181820] border border-[#2b2b36] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs text-[#e4e4e7] font-medium">
                  Atendendo hoje em Santana de Parnaíba com horários disponíveis
                </span>
              </div>
              <button
                onClick={onOpenBooking}
                className="text-xs text-[#d4af37] hover:underline font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer"
              >
                Ver Grade &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
