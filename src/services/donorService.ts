import { supabase } from '../lib/supabase';
import type { Donor } from '../lib/supabase';

export const donorService = {
  // Get all donors
  async getDonors(): Promise<Donor[]> {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching donors:', error);
      throw new Error('Failed to fetch donors');
    }

    return data || [];
  },

  // Add a new donor
  async addDonor(donor: Omit<Donor, 'id' | 'created_at'>): Promise<Donor> {
    const { data, error } = await supabase
      .from('donors')
      .insert([donor])
      .select()
      .single();

    if (error) {
      console.error('Error adding donor:', error);
      throw new Error('Failed to register donor');
    }

    return data;
  },

  // Delete a donor (admin only)
  async deleteDonor(id: string): Promise<void> {
    const { error } = await supabase
      .from('donors')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting donor:', error);
      throw new Error('Failed to delete donor');
    }
  },

  // Get donors by blood group (for matching)
  async getDonorsByBloodGroup(bloodGroups: string[]): Promise<Donor[]> {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .in('blood_group', bloodGroups)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching donors by blood group:', error);
      throw new Error('Failed to fetch compatible donors');
    }

    return data || [];
  },

  // Search donors
  async searchDonors(searchTerm: string, bloodGroupFilter?: string): Promise<Donor[]> {
    let query = supabase
      .from('donors')
      .select('*');

    if (bloodGroupFilter) {
      query = query.eq('blood_group', bloodGroupFilter);
    }

    if (searchTerm) {
      query = query.or(`name.ilike.%${searchTerm}%,location.ilike.%${searchTerm}%,contact.ilike.%${searchTerm}%`);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Error searching donors:', error);
      throw new Error('Failed to search donors');
    }

    return data || [];
  }
};