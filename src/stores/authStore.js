import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Define role constants for consistent usage across the application
export const ROLES = {
  ADMINISTRATOR: 'Administrator',
  PROCUREMENT_MANAGER: 'Procurement Manager',
  PROCUREMENT_OFFICER: 'Procurement Officer',
  FINANCE_CONTROLLER: 'Finance Controller',
  VENDOR: 'Vendor'
};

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
            role: ROLES.ADMINISTRATOR,
            department: 'IT',
            avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'manager@landmark.com', 
            password: 'manager123', 
            name: 'Sarah Wilson',
            role: ROLES.PROCUREMENT_MANAGER,
            department: 'Procurement',
            avatar: 'https://images.pexels.com/photos/3586798/pexels-photo-3586798.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'user@landmark.com', 
            password: 'user123', 
            name: 'Michael Chen',
            role: ROLES.PROCUREMENT_OFFICER,
            department: 'Operations',
            avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'finance@landmark.com', 
            password: 'finance123', 
            name: 'Emily Rodriguez',
            role: ROLES.FINANCE_CONTROLLER,
            department: 'Finance',
            avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
          },
          { 
            email: 'vendor@example.com', 
            password: 'vendor123', 
            name: 'Global Electronics',
            role: ROLES.VENDOR,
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
            role: ROLES.VENDOR,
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
          role: ROLES.VENDOR,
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

// Create a custom hook for checking access permissions
export const useHasAccess = (route) => {
  const { user } = useAuthStore();
  
  // Define the access control matrix
  const accessMatrix = {
    '/requisitions': [ROLES.PROCUREMENT_OFFICER],
    '/purchase-orders': [ROLES.PROCUREMENT_OFFICER],
    '/purchase-order-approval': [ROLES.PROCUREMENT_MANAGER],
    '/approvals': [ROLES.PROCUREMENT_MANAGER, ROLES.FINANCE_CONTROLLER],
    '/goods-receipt': [ROLES.PROCUREMENT_OFFICER],
    '/invoices': [ROLES.FINANCE_CONTROLLER],
    '/three-way-matching': [ROLES.FINANCE_CONTROLLER],
    '/payment-processing': [ROLES.FINANCE_CONTROLLER],
    '/vendors': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER],
    '/vendor-onboarding-dashboard': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
    '/contract-management': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER],
    '/executive-dashboard': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
    '/predictive-analytics': [ROLES.PROCUREMENT_MANAGER],
    '/self-service-bi': [ROLES.VENDOR, ROLES.PROCUREMENT_MANAGER],
    '/shipment/dashboard': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
    '/shipment/create': [ROLES.ADMINISTRATOR],
    '/shipment/documents': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
    '/shipment/automated-exceptions': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
    '/shipment/supplier-performance': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
    '/shipment/customs': [ROLES.ADMINISTRATOR],
    '/shipment/automated-reporting': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
    '/shipment/dashboard-customization': [ROLES.ADMINISTRATOR],
    '/shipment/user-management': [ROLES.ADMINISTRATOR],
    '/audit-log': [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER],
    // Vendor routes
    '/vendor-dashboard': [ROLES.VENDOR],
    '/vendor-dashboard/orders': [ROLES.VENDOR],
    '/vendor-dashboard/invoices': [ROLES.VENDOR],
    '/vendor-dashboard/contracts': [ROLES.VENDOR],
    '/vendor-dashboard/performance': [ROLES.VENDOR],
    '/vendor-dashboard/analytics': [ROLES.VENDOR],
    '/vendor-dashboard/profile': [ROLES.VENDOR],
  };
  
  // Check if the user has access to the route
  const hasAccess = () => {
    if (!user) return false;
    
    // Find the matching route in the access matrix
    // First check for exact match
    if (accessMatrix[route] && accessMatrix[route].includes(user.role)) {
      return true;
    }
    
    // Then check for parent routes (for nested routes)
    for (const [path, roles] of Object.entries(accessMatrix)) {
      if (route.startsWith(path) && roles.includes(user.role)) {
        return true;
      }
    }
    
    // Default routes that everyone can access
    if (route === '/' || route === '/settings' || route === '/reports') {
      return true;
    }
    
    return false;
  };
  
  return hasAccess();
};

export { useAuthStore };