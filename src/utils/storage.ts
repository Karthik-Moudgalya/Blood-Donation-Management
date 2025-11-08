import { Donor, BloodRequest, Admin } from '../types';

const STORAGE_KEYS = {
  DONORS: 'blood_donation_donors',
  REQUESTS: 'blood_donation_requests',
  ADMINS: 'blood_donation_admins',
  ADMIN_SESSION: 'blood_donation_admin_session'
};

// Initialize default admin
const initializeAdmins = () => {
  const existingAdmins = localStorage.getItem(STORAGE_KEYS.ADMINS);
  if (!existingAdmins) {
    const defaultAdmin: Admin = {
      id: '1',
      username: 'admin',
      password: 'admin123' // In real app, this would be hashed
    };
    localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify([defaultAdmin]));
  }
};

// Initialize storage
initializeAdmins();

export const storageService = {
  // Donors
  getDonors: (): Donor[] => {
    const data = localStorage.getItem(STORAGE_KEYS.DONORS);
    return data ? JSON.parse(data) : [];
  },

  addDonor: (donor: Omit<Donor, 'id' | 'registeredAt'>): Donor => {
    const donors = storageService.getDonors();
    const newDonor: Donor = {
      ...donor,
      id: Date.now().toString(),
      registeredAt: new Date().toISOString()
    };
    donors.push(newDonor);
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
    return newDonor;
  },

  deleteDonor: (id: string): void => {
    const donors = storageService.getDonors().filter(d => d.id !== id);
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
  },

  // Requests
  getRequests: (): BloodRequest[] => {
    const data = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return data ? JSON.parse(data) : [];
  },

  addRequest: (request: Omit<BloodRequest, 'id' | 'requestedAt'>): BloodRequest => {
    const requests = storageService.getRequests();
    const newRequest: BloodRequest = {
      ...request,
      id: Date.now().toString(),
      requestedAt: new Date().toISOString()
    };
    requests.push(newRequest);
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
    return newRequest;
  },

  deleteRequest: (id: string): void => {
    const requests = storageService.getRequests().filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
  },

  // Admin authentication
  authenticateAdmin: (username: string, password: string): boolean => {
    const admins: Admin[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMINS) || '[]');
    const admin = admins.find(a => a.username === username && a.password === password);
    if (admin) {
      localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify({ loggedIn: true, username }));
      return true;
    }
    return false;
  },

  isAdminLoggedIn: (): boolean => {
    const session = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    return session ? JSON.parse(session).loggedIn : false;
  },

  logoutAdmin: (): void => {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
  }
};