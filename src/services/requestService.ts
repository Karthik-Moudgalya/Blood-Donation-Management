import { supabase } from '../lib/supabase';
import type { BloodRequest } from '../lib/supabase';

export const requestService = {
  // Get all blood requests
  async getRequests(): Promise<BloodRequest[]> {
    const { data, error } = await supabase
      .from('blood_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching requests:', error);
      throw new Error('Failed to fetch blood requests');
    }

    return data || [];
  },

  // Add a new blood request
  async addRequest(request: Omit<BloodRequest, 'id' | 'created_at'>): Promise<BloodRequest> {
    const { data, error } = await supabase
      .from('blood_requests')
      .insert([request])
      .select()
      .single();

    if (error) {
      console.error('Error adding request:', error);
      throw new Error('Failed to submit blood request');
    }

    return data;
  },

  // Delete a blood request (admin only)
  async deleteRequest(id: string): Promise<void> {
    const { error } = await supabase
      .from('blood_requests')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting request:', error);
      throw new Error('Failed to delete blood request');
    }
  },

  // Search blood requests
  async searchRequests(searchTerm: string, bloodGroupFilter?: string): Promise<BloodRequest[]> {
    let query = supabase
      .from('blood_requests')
      .select('*');

    if (bloodGroupFilter) {
      query = query.eq('blood_group', bloodGroupFilter);
    }

    if (searchTerm) {
      query = query.or(`name.ilike.%${searchTerm}%,location.ilike.%${searchTerm}%,contact.ilike.%${searchTerm}%`);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Error searching requests:', error);
      throw new Error('Failed to search blood requests');
    }

    return data || [];
  },

  // Get requests by urgency
  async getRequestsByUrgency(urgency: string): Promise<BloodRequest[]> {
    const { data, error } = await supabase
      .from('blood_requests')
      .select('*')
      .eq('urgency', urgency)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching requests by urgency:', error);
      throw new Error('Failed to fetch urgent requests');
    }

    return data || [];
  }
};