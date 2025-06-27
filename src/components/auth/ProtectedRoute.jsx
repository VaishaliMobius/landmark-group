import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

function ProtectedRoute({ allowedRoles = [] }) {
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
    // Redirect vendors to vendor dashboard
    if (user.role === 'Vendor') {
      return <Navigate to="/vendor-dashboard" replace />;
    }
    
    // Redirect other roles to main dashboard
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;