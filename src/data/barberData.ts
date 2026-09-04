import { ServiceItem, Barber, Testimonial } from '../types';

export const BARBERSHOP_INFO = {
  name: 'GG Barbearia',
  tagline: 'Cabelo, Barba & Visagismo Masculino',
  city: 'Santana de Parnaíba - SP',
  address: 'Av. Tenente Marques, 4200 - Fazendinha / Santana de Parnaíba - SP',
  reference: 'Próximo ao Polo Central de Santana de Parnaíba',
  phoneDisplay: '(11) 98765-4321',
  whatsappNumber: '5511987654321', // format for wa.me
  instagram: '@ggbarbearia_sp',
  hours: [
    { days: 'Segunda a Sexta', time: '09:00 - 20:30' },
    { days: 'Sábado', time: '08:30 - 20:00' },
    { days: 'Domingo & Feriados', time: 'Fechado (Sob agendamento VIP)' },
  ],
  amenities: [
    'Toalha Quente com Aromaterapia',
    'Cerveja Artesanal & Café Expresso Cortesia',
    'Visagismo & Consultoria de Imagem',
    'Ambiente 100% Climatizado com Som Ambiente',
    'Wi-Fi Ultra Rápido & Espaço Lounge',
    'Estacionamento Privativo Gratuito',
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  // Cabelo
  {
    id: 'corte-degrade-navalhado',
    name: 'Degradê Navalhado (Skin Fade)',
    category: 'cabelo',
    tag: 'Mais Pedido',
    price: 65,
    duration: '45 min',
    description: 'Transição suave da pele ao topo com navalha de precisão e finalização com pomada matte italiana.',
    features: ['Acabamento milimétrico na lâmina', 'Visagismo de contornos faciais', 'Lavagem refrescante e estilização'],
    imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'corte-social-executivo',
    name: 'Corte Social Clássico / Executivo',
    category: 'cabelo',
    tag: 'Elegância Clássica',
    price: 60,
    duration: '40 min',
    description: 'Corte tradicional predominantemente feito na tesoura, respeitando o caimento natural dos fios.',
    features: ['Linhas sóbrias e alinhadas', 'Penteado com finalizador premium', 'Nuca limpa e costeletas desenhadas'],
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'corte-taper-fade',
    name: 'Taper Fade Contemporâneo',
    category: 'cabelo',
    tag: 'Tendência 2026',
    price: 65,
    duration: '45 min',
    description: 'Graduação moderna apenas nas têmporas e na nuca, mantendo densidade e textura expressiva no topo.',
    features: ['Laterais e nuca limpas', 'Realce de textura com pó texturizador', 'Visual moderno e despojado'],
    imageUrl: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'corte-buzz-cut',
    name: 'Buzz Cut / Militar Perfilado',
    category: 'cabelo',
    price: 45,
    duration: '30 min',
    description: 'Corte rente com máquina e perfeito alinhamento na navalha para máxima simetria e praticidade.',
    features: ['Geometria impecável na linha da testa', 'Lâmina descartável esterilizada', 'Loção pós-barba adstringente'],
    imageUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'corte-freestyle-riscos',
    name: 'Freestyle & Riscos Personalizados',
    category: 'cabelo',
    tag: 'Autoral',
    price: 80,
    duration: '50 min',
    description: 'Arte e geometria na lâmina. Riscos finos, traçados duplos ou desenhos autorais sob medida.',
    features: ['Design exclusivo', 'Corte degradê de base incluso', 'Precisão cirúrgica no acabamento'],
    imageUrl: 'https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?auto=format&fit=crop&w=800&q=80',
  },

  // Barba
  {
    id: 'barboterapia-completa',
    name: 'Barboterapia Completa com Toalha Quente',
    category: 'barba',
    tag: 'Experiência VIP',
    price: 55,
    duration: '40 min',
    description: 'Ritual tradicional de relaxamento com óleo essencial, toalha aquecida, massagem facial e navalha afiada.',
    features: ['Abertura de poros com vapor & toalha quente', 'Navalhado sem irritação ou foliculite', 'Balm nutritivo e massagem calmante'],
    imageUrl: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'alinhamento-barba',
    name: 'Alinhamento & Desenho de Barba',
    category: 'barba',
    price: 45,
    duration: '30 min',
    description: 'Definição precisa das linhas do rosto e pescoço com lâmina afiada e ajuste uniforme de volume.',
    features: ['Contorno limpo e simétrico', 'Aparo de fios rebeldes com tesoura', 'Óleo aromático de cedro'],
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pigmentacao-barba',
    name: 'Barboterapia + Pigmentação de Fios',
    category: 'barba',
    tag: 'Visual Marcante',
    price: 75,
    duration: '50 min',
    description: 'Camuflagem imperceptível de falhas e fios brancos, conferindo densidade, força e jovialidade à barba.',
    features: ['Tonalização hipoalergênica', 'Efeito natural sem marcação artificial', 'Toalha quente inclusa'],
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
  },

  // Combos
  {
    id: 'combo-master-gg',
    name: 'Combo Master GG: Cabelo + Barboterapia',
    category: 'combos',
    tag: 'O Favorito',
    price: 110,
    duration: '1h 20 min',
    description: 'A experiência definitiva da GG Barbearia. Qualquer corte de cabelo + ritual completo de barboterapia.',
    features: [
      'Corte de cabelo com visagismo completo',
      'Barboterapia com toalha quente e massagem',
      'Lavagem relaxante com mentol refrescante',
      'Cerveja ou café expresso premium grátis'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'combo-executivo-express',
    name: 'Combo Executivo: Social + Barba Alinhada',
    category: 'combos',
    price: 95,
    duration: '1 hora',
    description: 'Visual impecável para quem valoriza tempo e presença marcante no trabalho e eventos.',
    features: ['Corte na tesoura/máquina', 'Alinhamento rápido de bochechas e pescoço', 'Finalização sem brilho excessivo'],
    imageUrl: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'combo-platinum-grooming',
    name: 'Combo Platinum Grooming (Noivos & Eventos)',
    category: 'combos',
    tag: 'Luxo Total',
    price: 160,
    duration: '1h 45 min',
    description: 'Tratamento completo para datas especiais. Cabelo, barba, sobrancelha na lâmina, esfoliação e hidratação.',
    features: ['Corte + Barba completa', 'Design de sobrancelha masculina', 'Esfoliação e máscara facial detox', 'Brinde especial GG'],
    imageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
  },

  // Especiais / Tratamentos
  {
    id: 'corte-infantil',
    name: 'Corte Infantil (Cavalheirinhos)',
    category: 'especiais',
    price: 50,
    duration: '35 min',
    description: 'Atendimento paciente, descontraído e com todo o cuidado para crianças de todas as idades.',
    features: ['Ambiente acolhedor', 'Capa personalizada e pirulito', 'Corte moderno e bem finalizado'],
    imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'platinado-global',
    name: 'Nevou / Platinado Global Masculino',
    category: 'especiais',
    tag: 'Estilo Street',
    price: 140,
    duration: '2h 30 min',
    description: 'Descoloração segura com produtos de alta performance que protegem o couro cabeludo e garantem o tom branco puro.',
    features: ['Proteção anti-ressecamento', 'Matização platinada gelada', 'Corte finalizador incluso'],
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'guilherme',
    name: 'Guilherme "GG" Santos',
    role: 'Master Barber & Fundador',
    specialty: 'Especialista em Fade e Visagismo Facial',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'marcos',
    name: 'Marcos Vinícius',
    role: 'Barbeiro Sênior',
    specialty: 'Barboterapia Tradicional & Cortes Clássicos',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'felipe',
    name: 'Felipe Rocha',
    role: 'Barber & Stylist',
    specialty: 'Freestyle, Riscos & Cortes Contemporâneos',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rodrigo Medeiros',
    location: 'Fazendinha, Santana de Parnaíba',
    comment: 'Melhor barbearia de Santana de Parnaíba sem dúvidas! O degradê do GG é milimétrico e o ritual da toalha quente é outro nível de conforto.',
    rating: 5,
    service: 'Combo Master GG',
  },
  {
    id: '2',
    name: 'Carlos Eduardo Paiva',
    location: 'Alphaville, Santana de Parnaíba',
    comment: 'Ambiente top, cerveja gelada e profissionais que realmente entendem de visagismo. Você não precisa nem falar muito, eles sabem exatamente o que combina.',
    rating: 5,
    service: 'Degradê Navalhado + Barboterapia',
  },
  {
    id: '3',
    name: 'Lucas Nogueira',
    location: 'Centro Histórico, Santana de Parnaíba',
    comment: 'Agendamento super fácil pelo WhatsApp, sem fila de espera. Pontualidade britânica e atendimento impecável. Não corto mais em outro lugar.',
    rating: 5,
    service: 'Corte Executivo',
  },
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    title: 'Acabamento Clássico na Tesoura',
    category: 'Corte',
  },
  {
    url: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=800&q=80',
    title: 'Barboterapia com Toalha Quente',
    category: 'Barba',
  },
  {
    url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    title: 'Fade Navalhado de Alta Precisão',
    category: 'Degradê',
  },
  {
    url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80',
    title: 'Ambiente Lounge & Cadeiras Vintage',
    category: 'Espaço',
  },
  {
    url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    title: 'Alinhamento Simétrico de Barba',
    category: 'Barba',
  },
  {
    url: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=800&q=80',
    title: 'Contornos e Linhas Perfeitas',
    category: 'Corte',
  },
];
