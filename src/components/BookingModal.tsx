import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Check, User, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { SERVICES_LIST, BARBERS, BARBERSHOP_INFO } from '../data/barberData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    preselectedServiceId || 'corte-degrade-navalhado'
  );
  const [selectedBarberId, setSelectedBarberId] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('Hoje');
  const [selectedTime, setSelectedTime] = useState<string>('15:00');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  if (!isOpen) return null;

  const currentService = SERVICES_LIST.find(s => s.id === selectedServiceId) || SERVICES_LIST[0];
  const currentBarber = BARBERS.find(b => b.id === selectedBarberId);

  const availableDates = [
    { label: 'Hoje', val: 'Hoje (Santana de Parnaíba)' },
    { label: 'Amanhã', val: 'Amanhã' },
    { label: 'Próximo Sábado', val: 'Próximo Sábado' },
  ];

  const availableTimes = ['09:30', '11:00', '13:30', '15:00', '16:30', '18:00', '19:30'];

  const handleConfirmWhatsApp = () => {
    const barberName = currentBarber ? currentBarber.name : 'Primeiro barbeiro disponível';
    const message = `Olá GG Barbearia! 👋\n\nGostaria de confirmar meu agendamento na unidade de *Santana de Parnaíba*:\n\n✂️ *Serviço:* ${currentService.name} (R$ ${currentService.price},00)\n💈 *Barbeiro:* ${barberName}\n📅 *Data:* ${selectedDate}\n⏰ *Horário:* ${selectedTime}\n👤 *Cliente:* ${clientName || 'Cliente'}\n📱 *WhatsApp:* ${clientPhone || 'Não informado'}\n\nPoderiam confirmar a reserva? Obrigado!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${BARBERSHOP_INFO.whatsappNumber}?text=${encoded}`, '_blank');
    setBookingConfirmed(true);
  };

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleConfirmWhatsApp();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#111116] border border-[#d4af37]/40 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden my-6 animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#18181f] px-6 py-5 border-b border-[#25252e] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#d4af37] text-black font-bold flex items-center justify-center font-display text-base">
              GG
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#fafafa]">
                Agendar Horário Online
              </h3>
              <p className="text-[11px] text-[#a1a1aa]">
                GG Barbearia • Santana de Parnaíba - SP
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#202028] text-[#a1a1aa] hover:text-white flex items-center justify-center transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {bookingConfirmed ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h4 className="font-display text-xl font-bold text-[#fafafa]">
              Solicitação Enviada com Sucesso!
            </h4>

            <p className="text-sm text-[#a1a1aa] max-w-md mx-auto leading-relaxed">
              Sua conversa com a equipe da GG Barbearia no WhatsApp foi aberta para confirmação rápida do horário em Santana de Parnaíba.
            </p>

            <div className="p-4 rounded-xl bg-[#181820] border border-[#272733] text-left max-w-md mx-auto text-xs space-y-1.5 text-[#d4d4d8]">
              <div><strong>Serviço:</strong> {currentService.name}</div>
              <div><strong>Valor:</strong> R$ {currentService.price.toFixed(2).replace('.', ',')}</div>
              <div><strong>Data & Hora:</strong> {selectedDate} às {selectedTime}</div>
              <div><strong>Local:</strong> {BARBERSHOP_INFO.address}</div>
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-lg bg-[#d4af37] hover:bg-[#ebd074] text-black font-bold text-xs uppercase tracking-wider transition-all"
              >
                Concluir & Fechar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSimulatedSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Step 1: Select Service */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2">
                1. Escolha o Serviço (Cabelo / Barba / Combo)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1 border border-[#22222a] rounded-xl bg-[#0d0d10]">
                {SERVICES_LIST.map(srv => {
                  const isSelected = srv.id === selectedServiceId;
                  return (
                    <button
                      type="button"
                      key={srv.id}
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`p-3 rounded-lg text-left transition-all flex items-start justify-between border cursor-pointer ${
                        isSelected
                          ? 'bg-[#202029] border-[#d4af37] text-white shadow-sm'
                          : 'bg-[#141419] border-transparent hover:border-[#2f2f38] text-[#a1a1aa]'
                      }`}
                    >
                      <div className="pr-2">
                        <div className="text-xs font-bold text-[#fafafa] flex items-center gap-1.5">
                          <span>{srv.name}</span>
                        </div>
                        <span className="text-[11px] text-[#85858f]">{srv.duration}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-[#d4af37]">
                          R$ {srv.price}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#d4af37] ml-auto mt-1" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Choose Barber */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2">
                2. Barbeiro Preferido
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBarberId('any')}
                  className={`p-2.5 rounded-lg text-center border text-xs font-medium cursor-pointer transition-all ${
                    selectedBarberId === 'any'
                      ? 'bg-[#242430] border-[#d4af37] text-[#d4af37]'
                      : 'bg-[#141419] border-[#22222a] text-[#a1a1aa]'
                  }`}
                >
                  <User className="w-4 h-4 mx-auto mb-1 opacity-70" />
                  <span>Qualquer Barbeiro</span>
                </button>
                {BARBERS.map(barber => (
                  <button
                    type="button"
                    key={barber.id}
                    onClick={() => setSelectedBarberId(barber.id)}
                    className={`p-2.5 rounded-lg text-center border text-xs font-medium cursor-pointer transition-all ${
                      selectedBarberId === barber.id
                        ? 'bg-[#242430] border-[#d4af37] text-[#d4af37]'
                        : 'bg-[#141419] border-[#22222a] text-[#a1a1aa]'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden mx-auto mb-1 border border-[#333]">
                      <img src={barber.photoUrl} alt={barber.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="truncate block">{barber.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>3. Data Desejada</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {availableDates.map((d, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setSelectedDate(d.val)}
                      className={`p-2 rounded-lg text-center text-xs font-medium border cursor-pointer transition-all ${
                        selectedDate === d.val
                          ? 'bg-[#d4af37] text-black font-bold border-[#d4af37]'
                          : 'bg-[#141419] border-[#25252e] text-[#a1a1aa]'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>4. Horário</span>
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {availableTimes.map((t, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setSelectedTime(t)}
                      className={`py-1.5 px-1 rounded text-center text-xs font-medium border cursor-pointer transition-all ${
                        selectedTime === t
                          ? 'bg-[#d4af37] text-black font-bold border-[#d4af37]'
                          : 'bg-[#141419] border-[#25252e] text-[#a1a1aa]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Client Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#1f1f26]">
              <div>
                <label className="block text-xs font-medium text-[#d4d4d8] mb-1">
                  Seu Nome Completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Gustavo Lima"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#15151b] border border-[#2b2b35] text-white text-xs placeholder:text-[#666] focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#d4d4d8] mb-1">
                  Seu WhatsApp com DDD
                </label>
                <input
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={clientPhone}
                  onChange={e => setClientPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#15151b] border border-[#2b2b35] text-white text-xs placeholder:text-[#666] focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                id="modal-confirm-whatsapp-btn"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f1d374] to-[#caa42f] text-black font-extrabold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 text-black stroke-[2.5]" />
                <span>Confirmar Agendamento via WhatsApp</span>
              </button>
              <p className="text-center text-[11px] text-[#71717a] mt-2">
                Você será direcionado para o WhatsApp oficial da GG Barbearia em Santana de Parnaíba.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
