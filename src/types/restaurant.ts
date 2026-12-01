export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'Burgers' | 'Parathas & Wraps' | 'Loaded Fries';
  badge?: 'BEST SELLER' | 'OUR SPECIAL';
  description: string;
  serves: string;
  image: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface SpecialOffer {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  linkedMenuItemId: string;
  displayPrice: number;
  image: string;
  accentTone: 'fire' | 'ember' | 'gold';
}

export interface Testimonial {
  id: string;
  customerName: string;
  context: string;
  orderedItem: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  notes: string;
}
