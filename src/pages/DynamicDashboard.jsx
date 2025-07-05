import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, ROLES } from '../stores/authStore';
import ProcurementManagerDashboard from './ProcurementManagerDashboard';
import ProcurementOfficerDashboard from './ProcurementOfficerDashboard';
import FinanceControllerDashboard from './FinanceControllerDashboard';
import Dashboard from './Dashboard'; // Admin dashboard
import VendorDashboard from './vendor/VendorDashboard';

/**
 * Dynamic dashboard component that renders the appropriate dashboard based on user role
 */
function DynamicDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  // Redirect to login if no user
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null; // Will redirect to login
  }

  // Render the appropriate dashboard based on user role
  switch (user.role) {
    case ROLES.ADMINISTRATOR:
      return <Dashboard />;
    case ROLES.PROCUREMENT_MANAGER:
      return <ProcurementManagerDashboard />;
    case ROLES.PROCUREMENT_OFFICER:
      return <ProcurementOfficerDashboard />;
    case ROLES.FINANCE_CONTROLLER:
      return <FinanceControllerDashboard />;
    case ROLES.VENDOR:
      return <VendorDashboard />;
    default:
      return <Dashboard />; // Fallback to admin dashboard
  }
}

export default DynamicDashboard;