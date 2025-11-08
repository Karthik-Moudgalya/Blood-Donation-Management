// Types are now defined in src/lib/supabase.ts
// This file now only contains utility types and constants

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const URGENCY_OPTIONS = [
  { value: 'urgent', label: 'Urgent (Immediate)' },
  { value: 'within-24hrs', label: 'Within 24 Hours' },
  { value: 'normal', label: 'Normal' }
];