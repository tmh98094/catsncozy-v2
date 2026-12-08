import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

// Only create client if URL is provided, otherwise set to null
export const supabase: SupabaseClient | null = supabaseUrl
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database table names
export const TABLES = {
  cats: 'cats',
  rooms: 'rooms',
  testimonials: 'testimonials',
  about_gallery: 'about_gallery',
} as const;

export type TableName = keyof typeof TABLES;
