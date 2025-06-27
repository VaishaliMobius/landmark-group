import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      
      login: (credentials) => {
        // Hardcoded authentication for demo
        const validUsers = [
          { 
            email: 'admin@landmark.com', 
            password: 'admin123', 
            name: 'John Anderson',
            role: 'Administrator',
            department: 'IT',
            avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'manager@landmark.com', 
            password: 'manager123', 
            name: 'Sarah Wilson',
            role: 'Procurement Manager',
            department: 'Procurement',
            avatar: 'https://images.pexels.com/photos/3586798/pexels-photo-3586798.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'user@landmark.com', 
            password: 'user123', 
            name: 'Michael Chen',
            role: 'Procurement Officer',
            department: 'Operations',
            avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'vendor@example.com', 
            password: 'vendor123', 
            name: 'Global Electronics',
            role: 'Vendor',
            vendorId: 'VEN-002',
            status: 'active',
            onboardingCompleted: true,
            phone: '+1 (555) 987-6543',
            address: '456 Commerce St, New York, NY 10001',
            contactPerson: 'David Smith',
            website: 'https://globalelectronics.com',
            taxId: '12-3456789',
            bankName: 'Chase Bank',
            accountNumber: '****1234',
            routingNumber: '021000021',
            paymentTerms: 'Net 15',
            avatar: 'https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'newvendor@example.com', 
            password: 'newvendor123', 
            name: 'New Vendor Company',
            role: 'Vendor',
            vendorId: 'VEN-003',
            status: 'pending',
            onboardingCompleted: false,
            phone: '+1 (555) 123-9876',
            address: '789 New Business Ave, Chicago, IL 60601',
            avatar: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          }
        ];

        const user = validUsers.find(
          u => u.email === credentials.email && u.password === credentials.password
        );

        if (user) {
          const { password, ...userWithoutPassword } = user;
          set({ isAuthenticated: true, user: userWithoutPassword });
          return { success: true, user: userWithoutPassword };
        }
        return { success: false, user: null };
      },
      
      logout: () => {
        set({ isAuthenticated: false, user: null });
      },

      registerVendor: (vendorData) => {
        // In a real app, this would send data to the backend
        // For demo, we'll just set the user as authenticated with pending status
        const newVendor = {
          ...vendorData,
          role: 'Vendor',
          status: 'pending',
          onboardingCompleted: false,
          vendorId: `VEN-${Date.now()}`,
          avatar: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
        };
        
        set({ isAuthenticated: true, user: newVendor });
        return true;
      },

      updateVendorProfile: (updates) => {
        set((state) => ({
          user: { ...state.user, ...updates }
        }));
      },

      completeOnboarding: () => {
        set((state) => ({
          user: { ...state.user, onboardingCompleted: true, status: 'active' }
        }));
      }
    }),
    {
      name: 'auth-storage',
    }
  )
);

export { useAuthStore };