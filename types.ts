// types.ts

export interface Show {
  id: number;
  date: string;
  time: string;
  venue: string;
  city: string;
  ticketUrl: string;
  mapUrl: string;
  isPast?: boolean;
  status: 'active' | 'cancelled';
  ticketPrice: number;
  purchaseLimit?: number;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  publication: string;
}

export interface MerchItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  purchaseLimit?: number;
}

export interface GalleryImage {
    id: number;
    src: string;
    alt: string;
}

export interface CartItem {
  id: string; // "merch-1" or "ticket-3"
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
  purchaseLimit?: number;
  type: 'merch' | 'ticket';
  showDetails?: {
    venue: string;
    city: string;
    date: string;
  };
}

export interface Address {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
}
