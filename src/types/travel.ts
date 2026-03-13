export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  highlights: string[];
  inclusions: string[];
  activities: string[];
  category: 'beach' | 'mountain' | 'city' | 'historical' | 'adventure' | 'luxury';
  duration: string;
  bestTime: string;
  difficulty?: 'easy' | 'moderate' | 'challenging';
}

export interface SearchQuery {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface Booking {
  id: string;
  destinationId: string;
  destination: Destination;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: Date;
}

export interface Review {
  id: string;
  destinationId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: Date;
  helpful: number;
}