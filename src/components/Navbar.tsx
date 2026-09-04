import React, { useState } from 'react';
import { Scissors, MapPin, Calendar, Menu, X, Phone } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barberData';

interface NavbarProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#09090b]/90 backdrop-blur-md border-b border-[#27272a]/60 transition-all">
      {/* Top micro-bar with location highlight */}
      <div className="bg-[#121215] border-b border-[#202024] px-4 py-1.5 text-xs text-[#a1a1aa] flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="font-medium text-[#e4e4e7] truncate">
            {BARBERSHOP_INFO.city} • {BARBERSHOP_INFO.reference}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-[#a1a1aa]">Seg - Sáb: 09h às 20h</span>
          <a
            href={`https://wa.me/${BARBERSHOP_INFO.whatsappNumber}?text=Ol%C3%A1%20GG%20Barbearia!%20Vim%20pelo%20site%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d4af37] hover:text-[#f5d77f] transition-colors flex items-center gap-1"
          >
            <Phone className="w-3 h-3" />
            <span>{BARBERSHOP_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
          id="nav-logo-link"
        >
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#1c1c21] to-[#121216] border border-[#d4af37]/40 flex items-center justify-center group-hover:border-[#d4af37] transition-all shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            <Scissors className="w-5 h-5 text-[#d4af37] group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-widest text-[#fafafa] flex items-center gap-1.5">
              GG <span className="text-[#d4af37]">BARBEARIA</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-[#a1a1aa] uppercase font-medium">
              Santana de Parnaíba
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#d4d4d8]">
          <button
            onClick={() => scrollToSection('inicio')}
            className="hover:text-[#d4af37] transition-colors cursor-pointer py-1"
            id="nav-link-inicio"
          >
            Início
          </button>
          <button
            onClick={() => scrollToSection('cortes')}
            className="hover:text-[#d4af37] transition-colors cursor-pointer py-1"
            id="nav-link-cortes"
          >
            Cortes & Barba
          </button>
          <button
            onClick={() => scrollToSection('visagismo')}
            className="hover:text-[#d4af37] transition-colors cursor-pointer py-1"
            id="nav-link-visagismo"
          >
            Visagismo
          </button>
          <button
            onClick={() => scrollToSection('espaco')}
            className="hover:text-[#d4af37] transition-colors cursor-pointer py-1"
            id="nav-link-espaco"
          >
            O Espaço
          </button>
          <button
            onClick={() => scrollToSection('localizacao')}
            className="hover:text-[#d4af37] transition-colors cursor-pointer py-1"
            id="nav-link-localizacao"
          >
            Localização
          </button>
        </nav>

        {/* Action Button - High visibility */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => onOpenBooking()}
            id="nav-cta-agendar-btn"
            className="relative group overflow-hidden px-6 py-2.5 rounded-md font-semibold text-xs uppercase tracking-wider text-black bg-[#d4af37] hover:bg-[#f0cf65] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Calendar className="w-4 h-4 text-black" />
            <span>Agendar Horário</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => onOpenBooking()}
            className="sm:hidden px-3 py-2 rounded bg-[#d4af37] text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
            id="nav-mobile-quick-book"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Agendar</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#d4d4d8] hover:text-[#d4af37] transition-colors"
            aria-label="Abrir menu"
            id="nav-mobile-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0e0e12] border-b border-[#27272a] px-5 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => scrollToSection('inicio')}
            className="block w-full text-left py-2.5 text-base font-medium text-[#f4f4f5] hover:text-[#d4af37] border-b border-[#1f1f23]"
          >
            Início
          </button>
          <button
            onClick={() => scrollToSection('cortes')}
            className="block w-full text-left py-2.5 text-base font-medium text-[#f4f4f5] hover:text-[#d4af37] border-b border-[#1f1f23]"
          >
            Cortes & Barba (Catálogo)
          </button>
          <button
            onClick={() => scrollToSection('visagismo')}
            className="block w-full text-left py-2.5 text-base font-medium text-[#f4f4f5] hover:text-[#d4af37] border-b border-[#1f1f23]"
          >
            Conceito & Visagismo
          </button>
          <button
            onClick={() => scrollToSection('espaco')}
            className="block w-full text-left py-2.5 text-base font-medium text-[#f4f4f5] hover:text-[#d4af37] border-b border-[#1f1f23]"
          >
            O Espaço & Estrutura
          </button>
          <button
            onClick={() => scrollToSection('localizacao')}
            className="block w-full text-left py-2.5 text-base font-medium text-[#f4f4f5] hover:text-[#d4af37] border-b border-[#1f1f23]"
          >
            Santana de Parnaíba (Como Chegar)
          </button>

          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 rounded-md font-bold text-sm uppercase tracking-wider text-black bg-[#d4af37] hover:bg-[#f0cf65] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Meu Horário Agora</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
