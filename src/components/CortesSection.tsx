import React, { useState } from 'react';
import { Scissors, Clock, Sparkles, Check, ChevronRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/barberData';
import { ServiceCategory } from '../types';

interface CortesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const CortesSection: React.FC<CortesSectionProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');

  const filteredServices = activeCategory === 'todos'
    ? SERVICES_LIST
    : SERVICES_LIST.filter(item => item.category === activeCategory);

  const categories: { id: ServiceCategory; label: string }[] = [
    { id: 'todos', label: 'Todos os Serviços' },
    { id: 'cabelo', label: 'Cortes de Cabelo' },
    { id: 'barba', label: 'Barba & Barboterapia' },
    { id: 'combos', label: 'Combos Especiais' },
    { id: 'especiais', label: 'Tratamentos & Especiais' },
  ];

  return (
    <section id="cortes" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0b0b0e] relative">
      {/* Subtle background ambient details */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.06),_transparent_45%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(212,175,55,0.04),_transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181b] border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest mb-4">
            <Scissors className="w-3.5 h-3.5" />
            <span>Menu de Serviços & Cortes</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#fafafa] tracking-tight mb-4">
            CORTES DE CABELO E BARBA COM{' '}
            <span className="gold-gradient-text font-serif-luxury italic font-normal">
              Assinatura GG
            </span>
          </h2>

          <p className="font-sans-body text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
            Cada corte é executado com técnicas personalizadas de visagismo, respeitando seu estilo de vida, linhas faciais e tipo de fio. Escolha o seu serviço e garanta o horário desejado.
          </p>
        </div>

        {/* Category Tabs Filter */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map(cat => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                id={`tab-${cat.id}`}
                className={`px-4 sm:px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#d4af37] text-black shadow-[0_0_15px_rgba(212,175,55,0.35)]'
                    : 'bg-[#141418] text-[#a1a1aa] hover:text-[#fafafa] border border-[#27272a] hover:border-[#3f3f46]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map(service => (
            <div
              key={service.id}
              className="group bg-[#121217] rounded-xl border border-[#24242a] hover:border-[#d4af37]/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-lg hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Image Container with Tag */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#18181b]">
                  <img
                    src={service.imageUrl}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 contrast-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/40 to-transparent" />

                  {/* Badge */}
                  {service.tag && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#d4af37] text-black text-[11px] font-bold uppercase tracking-wider shadow-md">
                      {service.tag}
                    </div>
                  )}

                  {/* Duration */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-[#27272a] text-[#d4d4d8] text-xs font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#fafafa] group-hover:text-[#d4af37] transition-colors leading-snug">
                      {service.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed mb-5 min-h-[42px]">
                    {service.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6 border-t border-[#1e1e24] pt-4">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#d1d1d6]">
                        <Check className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Price & Action */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-[#1c1c22] mt-auto">
                <div>
                  <span className="text-[10px] uppercase text-[#71717a] block tracking-wider">A partir de</span>
                  <div className="text-xl sm:text-2xl font-bold text-[#fafafa] flex items-baseline gap-0.5">
                    <span className="text-xs text-[#d4af37]">R$</span>
                    <span>{service.price.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectService(service.id)}
                  id={`btn-agendar-${service.id}`}
                  className="px-4 py-2.5 rounded-lg bg-[#1a1a20] hover:bg-[#d4af37] text-[#e4e4e7] hover:text-black border border-[#33333d] hover:border-[#d4af37] text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                >
                  <span>Agendar Este</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Help Strip */}
        <div className="mt-14 p-6 rounded-xl bg-gradient-to-r from-[#141418] via-[#1a1a22] to-[#141418] border border-[#27272a] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#fafafa]">Não sabe qual corte mais combina com você?</h4>
              <p className="text-xs text-[#a1a1aa]">Ao chegar na GG Barbearia, nossos barbeiros fazem a consultoria de visagismo antes do primeiro corte sem custo adicional.</p>
            </div>
          </div>
          <button
            onClick={() => onSelectService('corte-degrade-navalhado')}
            className="shrink-0 px-5 py-3 rounded-lg bg-[#d4af37] hover:bg-[#edd072] text-black text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            Quero Uma Consultoria
          </button>
        </div>
      </div>
    </section>
  );
};
