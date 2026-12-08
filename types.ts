export interface Cat {
  id: number;
  name: string;
  dateOfBirth: string; // ISO date string
  age?: string;
  breed: string;
  image: string;
  images?: string[];
  gender: 'Male' | 'Female';
  personality: string[];
}

export interface Service {
  id: number;
  title: string;
  price: string;
  description: string;
  icon: string;
  images: string[];
}

export type ViewState =
  | 'loading'
  | 'home'
  | 'about'
  | 'services'
  | 'board'
  | 'grooming'
  | 'adopt'
  | 'community'
  | 'admin'
  | 'privacy';

export type Tab = 'cats' | 'testimonials' | 'services' | 'galleries';

export interface AdoptionFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface BookingFormData {
  name: string;
  catName: string;
  dates: string;
  notes: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  feedback: string;
  image: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface GalleryItem {
  id: number;
  image: string;
  caption?: string;
}

export interface RoomType {
  id: number;
  name: string;
  description: string;
  price: number;
  priceUnit: string;
  capacity: string;
  maxCapacity: string;
  standardCount: number;
  maxCount: number;
  badge?: string;
  highlights?: string[];
  images: string[];
}
