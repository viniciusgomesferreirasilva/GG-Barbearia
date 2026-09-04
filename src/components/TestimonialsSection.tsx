import React from 'react';
import { Star, MessageSquare, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/barberData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0b0b0e] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181b] border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Avaliações de Clientes</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#fafafa] tracking-tight mb-4">
            QUEM CORTA NA GG,{' '}
            <span className="gold-gradient-text font-serif-luxury italic font-normal">
              Recomenda
            </span>
          </h2>

          <p className="font-sans-body text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
            Mais de 5.000 cavalheiros atendidos em Santana de Parnaíba e região metropolitana.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(item => (
            <div
              key={item.id}
              className="bg-[#121217] rounded-xl border border-[#24242c] p-6 sm:p-7 flex flex-col justify-between relative shadow-lg"
            >
              <Quote className="w-8 h-8 text-[#d4af37]/15 absolute top-5 right-5" />

              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-[#d4d4d8] leading-relaxed mb-6 italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author */}
              <div className="pt-4 border-t border-[#1e1e24] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-[#fafafa]">{item.name}</h4>
                  <span className="text-[11px] text-[#a1a1aa] block">{item.location}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#1f1f26] text-[#d4af37] text-[10px] font-semibold">
                  {item.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
