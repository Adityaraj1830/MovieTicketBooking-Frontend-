export interface Content {
  id: string;
  title: string;
  type: 'movie' | 'series' | 'anime' | 'kdrama';
  genre: string[];
  rating: number;
  duration: string;
  language: string;
  releaseDate: string;
  poster: string;
  banner: string;
  description: string;
  cast: Actor[];
  trailer?: string;
  isPopular?: boolean;
  isTrending?: boolean;
  isNewRelease?: boolean;
}

export interface Actor {
  id: string;
  name: string;
  character: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Booking {
  id: string;
  contentId: string;
  contentTitle: string;
  contentPoster: string;
  location: string;
  date: string;
  time: string;
  seats: string[];
  totalPrice: number;
  createdAt: Date;
}

export interface Theater {
  id: string;
  name: string;
  location: string;
  showtimes: string[];
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  isAvailable: boolean;
  price: number;
}