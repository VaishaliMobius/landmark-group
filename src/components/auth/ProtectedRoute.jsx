import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

function ProtectedRoute({ allowedRoles = [], element }) {
  const { isAuthenticated, user } = useAuthStore();

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user doesn't exist, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // For vendors with pending status and incomplete onboarding, redirect to onboarding
  if (user.role === 'Vendor' && user.status === 'pending' && !user.onboardingCompleted) {
    return <Navigate to="/vendor-onboarding" replace />;
  }

  // If roles are specified and user's role is not included, redirect to appropriate page
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    switch (user.role) {
      case 'Vendor':
        return <Navigate to="/vendor-dashboard" replace />;
      case 'Procurement Officer':
      case 'Procurement Manager':
      case 'Administrator':
      case 'Finance Controller':
        return <Navigate to="/" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }

  // If element is provided, render it directly (for nested routes)
  // Otherwise, render the Outlet (for parent routes)
  return element ? element : <Outlet />;
}

export default ProtectedRoute;