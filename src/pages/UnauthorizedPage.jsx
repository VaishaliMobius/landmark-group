import { motion } from 'framer-motion';
import { Shield, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

function UnauthorizedPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  
  // Determine the appropriate redirect based on user role
  const getRedirectPath = () => {
    if (!user) return '/login';
    
    if (user.role === 'Vendor') {
      return '/vendor-dashboard';
    }
    
    return '/';
  };
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden"
      >
        <div className="p-6">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-3 rounded-full">
              <Shield className="h-12 w-12 text-red-600" />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">Access Denied</h1>
          <p className="text-center text-gray-600 mb-6">
            You don't have permission to access this page. This area is restricted to authorized personnel only.
          </p>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Why am I seeing this?</h3>
              <p className="text-sm text-gray-600">
                Your current role ({user?.role || 'Unauthenticated'}) doesn't have the necessary permissions to view this content.
                If you believe this is an error, please contact your system administrator.
              </p>
            </div>
            
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => navigate(-1)}
                className="btn-secondary flex items-center justify-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </button>
              
              <Link
                to={getRedirectPath()}
                className="btn-primary flex items-center justify-center"
              >
                Return to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default UnauthorizedPage;