export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string; // Will map to Lucide icons
  image: string;
  itemCount: string;
}

export interface Brand {
  name: string;
  logoUrl: string; // Placeholder or initials
  description: string;
}

export interface WhyChooseCard {
  title: string;
  description: string;
  iconName: string;
}

export interface Offer {
  id: string;
  title: string;
  discount: string;
  description: string;
  validUntil: string;
  code: string;
  category: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  startingPrice: number;
  originalPrice?: number;
  emiAvailable: boolean;
  minEmiAmount: number;
  image: string;
  isBestSeller: boolean;
  rating: number;
  features: string[];
  specifications: Record<string, string>;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  avatarSeed: string; // For creating random dicebear or colored avatars
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'showroom' | 'appliances' | 'electronics' | 'delivery';
  image: string;
  description: string;
}

export interface EmiPartner {
  name: string;
  logoType: 'bajaj' | 'hdfc' | 'tvs' | 'idfc' | 'sbi';
  fullName: string;
  benefit: string;
}
