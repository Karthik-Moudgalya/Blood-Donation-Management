import React, { useState } from 'react';
import { Heart, User, Phone, MapPin, Droplets, Clock, Search, CheckCircle } from 'lucide-react';
import { BLOOD_GROUPS, URGENCY_OPTIONS } from '../types';
import { requestService } from '../services/requestService';
import { donorService } from '../services/donorService';
import { getCompatibleDonors } from '../utils/bloodCompatibility';
import type { Donor } from '../lib/supabase';

interface BloodRequestProps {
  onNavigate: (page: string) => void;
}

export default function BloodRequest({ onNavigate }: BloodRequestProps) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    location: '',
    bloodGroup: '',
    urgency: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [matchedDonors, setMatchedDonors] = useState<Donor[]>([]);
  const [showDonors, setShowDonors] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact information is required';
    } else if (!/^[\w\.-]+@[\w\.-]+\.\w+$/.test(formData.contact) && !/^\+?[\d\s-()]{10,}$/.test(formData.contact)) {
      newErrors.contact = 'Please enter a valid email or phone number';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }

    if (!formData.urgency) {
      newErrors.urgency = 'Urgency level is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save the request
      await requestService.addRequest({
        name: formData.name.trim(),
        contact: formData.contact.trim(),
        location: formData.location.trim(),
        blood_group: formData.bloodGroup,
        urgency: formData.urgency as 'urgent' | 'within-24hrs' | 'normal'
      });

      // Find compatible donors
      const compatibleBloodGroups = getCompatibleDonors(formData.bloodGroup as any);
      const compatible = await donorService.getDonorsByBloodGroup(compatibleBloodGroups);
      
      setMatchedDonors(compatible);
      setIsSubmitted(true);
      setShowDonors(true);
    } catch (error) {
      console.error('Error submitting request:', error);
      alert('Failed to submit blood request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'text-red-600 bg-red-100';
      case 'within-24hrs': return 'text-orange-600 bg-orange-100';
      default: return 'text-green-600 bg-green-100';
    }
  };

  if (isSubmitted && showDonors) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Submitted Successfully!</h1>
            <p className="text-gray-600">We found {matchedDonors.length} compatible donors in our database</p>
          </div>

          {matchedDonors.length > 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Search className="h-6 w-6 mr-2 text-blue-600" />
                Compatible Donors for {formData.bloodGroup}
              </h2>
              
              <div className="grid gap-6">
                {matchedDonors.map((donor) => (
                  <div key={donor.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            donor.blood_group === 'O-' ? 'bg-purple-100 text-purple-800' : 'bg-red-100 text-red-800'
                          }`}>
                            <Droplets className="h-4 w-4 mr-1" />
                            {donor.blood_group}
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{donor.name}</h3>
                        <div className="space-y-1 text-gray-600">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span>{donor.location}</span>
                          </div>
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            <span>{donor.age} years old</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0">
                        <a
                          href={`tel:${donor.contact}`}
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Phone className="h-4 w-4 mr-2" />
                          Contact Donor
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-yellow-50 rounded-lg">
                <h3 className="text-sm font-semibold text-yellow-900 mb-2">Important Notes:</h3>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Please verify donor availability before visiting</li>
                  <li>• Ensure proper medical screening is conducted</li>
                  <li>• Contact the nearest blood bank for collection</li>
                  <li>• Be respectful of donor's time and decision</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onNavigate('home')}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Go to Homepage
                </button>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setShowDonors(false);
                    setFormData({ name: '', contact: '', location: '', bloodGroup: '', urgency: '' });
                    setMatchedDonors([]);
                  }}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Search className="h-8 w-8 text-orange-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">No Compatible Donors Found</h2>
              <p className="text-gray-600 mb-6">
                We don't have any registered donors with compatible blood types in our current database. 
                Don't worry - we've saved your request and will notify you when compatible donors register.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('home')}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Go to Homepage
                </button>
                <button
                  onClick={() => onNavigate('register')}
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  Encourage Others to Register
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="bg-blue-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Droplets className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Blood</h1>
          <p className="text-gray-600">Submit your blood requirement and find compatible donors</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-2" />
                Patient/Requester Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter patient or requester name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>

            {/* Contact Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="h-4 w-4 inline mr-2" />
                Contact (Phone or Email) *
              </label>
              <input
                type="text"
                value={formData.contact}
                onChange={(e) => handleInputChange('contact', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.contact ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Phone number or email address"
              />
              {errors.contact && <p className="mt-1 text-sm text-red-600">{errors.contact}</p>}
            </div>

            {/* Location Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="h-4 w-4 inline mr-2" />
                Hospital/Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.location ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Hospital name or location"
              />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
            </div>

            {/* Blood Group Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Droplets className="h-4 w-4 inline mr-2" />
                Required Blood Group *
              </label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.bloodGroup ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              >
                <option value="">Select required blood group</option>
                {BLOOD_GROUPS.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
              {errors.bloodGroup && <p className="mt-1 text-sm text-red-600">{errors.bloodGroup}</p>}
            </div>

            {/* Urgency Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="h-4 w-4 inline mr-2" />
                Urgency Level *
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => handleInputChange('urgency', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.urgency ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              >
                <option value="">Select urgency level</option>
                {URGENCY_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              {errors.urgency && <p className="mt-1 text-sm text-red-600">{errors.urgency}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-lg font-semibold text-white transition-all duration-300 ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 transform hover:scale-105'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Submitting Request...</span>
                </div>
              ) : (
                'Submit Blood Request'
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-red-50 rounded-lg">
            <h3 className="text-sm font-semibold text-red-900 mb-2">Emergency Guidelines:</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• For immediate emergencies, contact emergency services (911)</li>
              <li>• Ensure hospital blood bank is contacted first</li>
              <li>• Verify blood type and cross-matching requirements</li>
              <li>• Have medical prescription ready if required</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}