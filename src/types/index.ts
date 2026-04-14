export interface Budget {
  total: number;
  hotel: number;
  food: number;
  transport: number;
  misc: number;
}

export interface TripPlan {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  days: number;
  budget: Budget;
  places: Place[];
  hotels: Hotel[];
  restaurants: Restaurant[];
}

export interface Place {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  latitude: number;
  longitude: number;
  estimatedCost: number;
  priority: number;
}

export interface Hotel {
  id: string;
  name: string;
  address: string;
  pricePerNight: number;
  rating: number;
  imageUrl: string;
  bookingUrl: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  pricePerPerson: number;
  rating: number;
  address: string;
  latitude: number;
  longitude: number;
}

export interface Train {
  trainNo: string;
  name: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  status: 'On Time' | 'Delayed' | 'Cancelled';
  delayMinutes?: number;
  fare: number;
}

export interface CostBreakdown {
  hotels: number;
  restaurants: number;
  places: number;
  transport: number;
  misc: number;
  total: number;
}

export type Language = 'en' | 'hi' | 'ta' | 'te' | 'kn' | 'ml' | 'mr' | 'bn' | 'gu' | 'pa' | 'fr' | 'es' | 'de' | 'zh' | 'ja' | 'ko' | 'ru';

export const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ta', name: 'Tamil' },
  { code: 'te', name: 'Telugu' },
  { code: 'kn', name: 'Kannada' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'mr', name: 'Marathi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'gu', name: 'Gujarati' },
  { code: 'pa', name: 'Punjabi' },
  { code: 'fr', name: 'French' },
  { code: 'es', name: 'Spanish' },
  { code: 'de', name: 'German' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ru', name: 'Russian' },
];
