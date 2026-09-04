import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barberData';

interface MobileStickyBookingProps {
  onOpenBooking: () => void;
}

export const MobileStickyBooking: React.FC<MobileStickyBookingProps> = ({ onOpenBooking }) => {
  return (
    <aside
      aria-label="Barra de agendamento rápido"
      className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-[#0c0c10]/95 backdrop-blur-md border-t border-[#2a2a34] p-3 px-4 shadow-[0_-4px_25px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href={`https://wa.me/${BARBERSHOP_INFO.whatsappNumber}?text=Ol%C3%A1%20GG%20Barbearia!%20Gostaria%20de%20agendar%20um%20corte/barba%20em%20Santana%20de%20Parna%C3%ADba.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-lg bg-[#181820] border border-[#2b2b35] flex items-center justify-center text-[#25D366] hover:bg-[#20202a] active:scale-95 transition-all shrink-0"
          aria-label="WhatsApp direto"
        >
          <MessageCircle className="w-5 h-5 fill-[#25D366]/20" />
        </a>

        <button
          onClick={onOpenBooking}
          id="sticky-mobile-agendar-btn"
          className="flex-1 h-12 rounded-lg bg-[#d4af37] active:bg-[#f1d374] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-black stroke-[2.5]" />
          <span>Agendar Horário Online</span>
        </button>
      </div>
    </aside>
  );
};
