export type ServiceCategory = 'todos' | 'cabelo' | 'barba' | 'combos' | 'especiais';

export interface ServiceItem {
  id: string;
  name: string;
  category: 'cabelo' | 'barba' | 'combos' | 'especiais';
  tag?: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  specialty: string;
  photoUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  rating: number;
  service: string;
}

export interface BookingData {
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes?: string;
}
