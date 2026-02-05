export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  beds: number;
  baths: number;
  sqft: number;
  type: 'House' | 'Apartment' | 'Condo' | 'Townhouse' | 'Luxury';
  image: string;
  images: string[];
  description: string;
  agentId: string;
  virtualTourUrl?: string;
  amenities: string[];
  lat: number;
  lng: number;
  yearBuilt: number;
  parking: number;
  hoa: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  rating: number;
  reviewCount: number;
  specialties: string[];
}

export interface Neighborhood {
  id: string;
  name: string;
  description: string;
  image: string;
  stats: {
    walkScore: number;
    transitScore: number;
    medianPrice: number;
    population: number;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}