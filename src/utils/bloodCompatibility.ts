import { BloodGroup } from '../types';

// Blood donation compatibility rules
export const getCompatibleDonors = (requiredBloodGroup: BloodGroup): BloodGroup[] => {
  const compatibility: Record<BloodGroup, BloodGroup[]> = {
    'A+': ['A+', 'A-', 'O+', 'O-'],
    'A-': ['A-', 'O-'],
    'B+': ['B+', 'B-', 'O+', 'O-'],
    'B-': ['B-', 'O-'],
    'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], // Universal recipient
    'AB-': ['A-', 'B-', 'AB-', 'O-'],
    'O+': ['O+', 'O-'],
    'O-': ['O-'] // Universal donor (can only receive O-)
  };

  return compatibility[requiredBloodGroup] || [];
};

export const canDonate = (donorBloodGroup: BloodGroup, recipientBloodGroup: BloodGroup): boolean => {
  const compatibleDonors = getCompatibleDonors(recipientBloodGroup);
  return compatibleDonors.includes(donorBloodGroup);
};