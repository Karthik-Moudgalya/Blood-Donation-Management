import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our database tables
export interface Donor {
  id: string;
  name: string;
  age: number;
  contact: string;
  location: string;
  blood_group: string;
  created_at: string;
}

export interface BloodRequest {
  id: string;
  name: string;
  contact: string;
  location: string;
  blood_group: string;
  urgency: 'urgent' | 'within-24hrs' | 'normal';
  created_at: string;
}