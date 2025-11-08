import { Show, Testimonial, MerchItem, GalleryImage } from './types';

export const comedianImageUrl = '/assets/images/meet_alex.png';

export const upcomingShows: Show[] = [
  { id: 1, date: 'OCT 25, 2024', time: '8:00 PM', venue: 'The Laugh Factory', city: 'New York, NY', ticketUrl: 'https://in.bookmyshow.com/', mapUrl: 'https://maps.google.com', status: 'active', ticketPrice: 55, purchaseLimit: 8 },
  { id: 2, date: 'NOV 12, 2024', time: '7:30 PM', venue: 'Comedy Cellar', city: 'New York, NY', ticketUrl: 'https://in.bookmyshow.com/', mapUrl: 'https://maps.google.com', status: 'active', ticketPrice: 60, purchaseLimit: 8 },
  { id: 3, date: 'NOV 28, 2024', time: '9:00 PM', venue: 'The Improv', city: 'Los Angeles, CA', ticketUrl: 'https://in.bookmyshow.com/', mapUrl: 'https://maps.google.com', status: 'active', ticketPrice: 65, purchaseLimit: 6 },
  { id: 4, date: 'DEC 05, 2024', time: '8:00 PM', venue: 'Zanies Comedy Club', city: 'Chicago, IL', ticketUrl: 'https://in.bookmyshow.com/', mapUrl: 'https://maps.google.com', status: 'active', ticketPrice: 50, purchaseLimit: 10 },
  { id: 5, date: 'DEC 15, 2024', time: '7:00 PM', venue: 'The Punchline', city: 'Atlanta, GA', ticketUrl: 'https://in.bookmyshow.com/', mapUrl: 'https://maps.google.com', status: 'active', ticketPrice: 45, purchaseLimit: 10 },
];

export const pastShows: Show[] = [
  { id: 6, date: 'SEP 10, 2024', time: '8:00 PM', venue: 'The Comedy Store', city: 'Los Angeles, CA', ticketUrl: '#', mapUrl: 'https://maps.google.com', isPast: true, status: 'active', ticketPrice: 65 },
  { id: 7, date: 'AUG 22, 2024', time: '7:30 PM', venue: 'Helium Comedy Club', city: 'Philadelphia, PA', ticketUrl: '#', mapUrl: 'https://maps.google.com', isPast: true, status: 'active', ticketPrice: 50 },
  { id: 8, date: 'JUL 15, 2024', time: '9:00 PM', venue: 'Cap City Comedy Club', city: 'Austin, TX', ticketUrl: '#', mapUrl: 'https://maps.google.com', isPast: true, status: 'active', ticketPrice: 55 },
];

export const testimonials: Testimonial[] = [
  { id: 1, quote: "Alex Chuckles is a comedic genius. A must-see show!", author: 'Jane Doe', publication: 'The Comedy Times' },
  { id: 2, quote: "I haven't laughed that hard in years. Absolutely brilliant!", author: 'John Smith', publication: 'Entertainment Weekly' },
  { id: 3, quote: "A fresh and hilarious perspective on modern life. Alex is a star on the rise.", author: 'Emily White', publication: 'Vulture' },
  { id: 4, quote: "Effortlessly funny and relatable. The best night out.", author: 'Michael Brown', publication: 'The New Yorker' },
];

export const merchItems: MerchItem[] = [
  { id: 1, name: '"Chaos" Tour T-Shirt', price: 25.00, imageUrl: '/assets/images/merch_tshirt.png', category: 'Apparel', purchaseLimit: 5 },
  { id: 2, name: 'Signature Joke Mug', price: 15.00, imageUrl: '/assets/images/merch_cup.png', category: 'Accessories', purchaseLimit: 10 },
  { id: 3, name: '"Laughing" Hoodie', price: 45.00, imageUrl: '/assets/images/merch_hoodie.png', category: 'Apparel', purchaseLimit: 3 },
  { id: 4, name: 'Comedy Special Poster', price: 10.00, imageUrl: '/assets/images/merch_poster.png', category: 'Posters', purchaseLimit: 10 },
  { id: 5, name: 'Chuckles Beanie', price: 20.00, imageUrl: '/assets/images/merch_cap.png', category: 'Accessories', purchaseLimit: 10 },
  { id: 6, name: '"Still Standing" Tee', price: 25.00, imageUrl: '/assets/images/merch_tee.png', category: 'Apparel', purchaseLimit: 5 },
];

export const galleryImages: GalleryImage[] = [
  { id: 1, src: '/assets/images/img1.png', alt: 'Alex performing on stage with a spotlight' },
  { id: 2, src: '/assets/images/img2.png', alt: 'A large, cheering crowd at a comedy show' },
  { id: 3, src: '/assets/images/img3.png', alt: 'A candid shot of a comedian laughing backstage' },
  { id: 4, src: '/assets/images/img4.png', alt: 'A comedy club with bright lights' },
  { id: 5, src: '/assets/images/img5.png', alt: 'A black and white portrait of a comedian' },
  { id: 6, src: '/assets/images/img6.png', alt: 'Close-up of a comedian telling a joke into a microphone' },
];