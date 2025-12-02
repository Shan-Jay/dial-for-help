import { create } from 'zustand';

export const useStore = create((set) => ({
  userLocation: null,
  setUserLocation: (location) => set({ userLocation: location }),

  selectedService: null,
  setSelectedService: (service) => set({ selectedService: service }),

  filters: {
    serviceType: '',
    radius: 5,
    searchQuery: '',
  },
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  adminToken: null,
  setAdminToken: (token) => set({ adminToken: token }),

  currentAdmin: null,
  setCurrentAdmin: (admin) => set({ currentAdmin: admin }),
}));
