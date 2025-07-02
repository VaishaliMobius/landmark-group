import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Requisitions from './pages/Requisitions';
import PurchaseOrders from './pages/PurchaseOrders';
import Vendors from './pages/Vendors';
import Invoices from './pages/Invoices';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import ApprovalCenter from './pages/ApprovalCenter';
import ProtectedRoute from './components/auth/ProtectedRoute';
import VendorRegistration from './pages/vendor/VendorRegistration';
import VendorOnboarding from './pages/vendor/VendorOnboarding';
import VendorOnboardingPortal from './pages/vendor/VendorOnboardingPortal';
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorOrders from './pages/vendor/VendorOrders';
import VendorInvoices from './pages/vendor/VendorInvoices';
import VendorProfile from './pages/vendor/VendorProfile';
import VendorPerformanceReport from './pages/vendor/VendorPerformanceReport';
import VendorOnboardingDashboard from './pages/vendor/VendorOnboardingDashboard';

// P2P Process Screens
import ThreeWayMatching from './pages/p2p/ThreeWayMatching';
import PaymentProcessing from './pages/p2p/PaymentProcessing';
import GoodsReceipt from './pages/p2p/GoodsReceipt';
import PurchaseOrderApproval from './pages/p2p/PurchaseOrderApproval';

// Analytics Screens
import ExecutiveDashboard from './pages/analytics/ExecutiveDashboard';
import PredictiveAnalytics from './pages/analytics/PredictiveAnalytics';
import SelfServiceBI from './pages/vendor/SelfServiceBI';

// Vendor Management Screens
import ContractManagement from './pages/vendor/ContractManagement';

// Shipment Management Screens
import ShipmentCreation from './pages/shipment/ShipmentCreation';
import DocumentValidation from './pages/shipment/DocumentValidation';
import ExceptionHandling from './pages/shipment/ExceptionHandling';
import CustomsFiling from './pages/shipment/CustomsFiling';
import ShipmentTracking from './pages/shipment/ShipmentTracking';
import ShipmentDashboard from './pages/shipment/ShipmentDashboard';
import DocumentManagement from './pages/shipment/DocumentManagement';
import ShipmentDetails from './pages/shipment/ShipmentDetails';
import AutomatedExceptionManagement from './pages/shipment/AutomatedExceptionManagement';
import SupplierPerformanceAnalysis from './pages/shipment/SupplierPerformanceAnalysis';
import AutomatedReporting from './pages/shipment/AutomatedReporting';
import DashboardCustomization from './pages/shipment/DashboardCustomization';
import UserManagement from './pages/shipment/UserManagement';

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register-vendor" element={<VendorRegistration />} />
      <Route path="/vendor-portal" element={<VendorOnboardingPortal />} />
      
      {/* Vendor Onboarding - Accessible to pending vendors */}
      <Route path="/vendor-onboarding" element={<VendorOnboarding />} />
      
      {/* Vendor Routes - Protected for vendors only */}
      <Route element={<ProtectedRoute allowedRoles={['Vendor']} />}>
        <Route path="/vendor-dashboard" element={<DashboardLayout />}>
          <Route index element={<VendorDashboard />} />
          <Route path="orders" element={<VendorOrders />} />
          <Route path="invoices" element={<VendorInvoices />} />
          <Route path="profile" element={<VendorProfile />} />
          <Route path="performance" element={<VendorPerformanceReport />} />
          <Route path="contracts" element={<ContractManagement />} />
          <Route path="analytics" element={<SelfServiceBI />} />
        </Route>
      </Route>
      
      {/* Admin/Procurement Routes - Protected for admin roles only */}
      <Route element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager', 'Procurement Officer']} />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="requisitions" element={<Requisitions />} />
          <Route path="purchase-orders" element={<PurchaseOrders />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="approvals" element={<ApprovalCenter />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          
          {/* P2P Process Routes */}
          <Route path="three-way-matching" element={<ThreeWayMatching />} />
          <Route path="payment-processing" element={<PaymentProcessing />} />
          <Route path="goods-receipt" element={<GoodsReceipt />} />
          <Route path="purchase-order-approval" element={<PurchaseOrderApproval />} />
          
          {/* Analytics Routes */}
          <Route path="executive-dashboard" element={<ExecutiveDashboard />} />
          <Route path="predictive-analytics" element={<PredictiveAnalytics />} />
          <Route path="self-service-bi" element={<SelfServiceBI />} />
          
          {/* Vendor Management Routes */}
          <Route path="contract-management" element={<ContractManagement />} />
          <Route path="vendor-onboarding-dashboard" element={<VendorOnboardingDashboard />} />
          
          {/* Shipment Management Routes - Restricted to specific roles */}
          <Route element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} />}>
            <Route path="shipment/create" element={<ShipmentCreation />} />
            <Route path="shipment/dashboard-customization" element={<DashboardCustomization />} />
            <Route path="shipment/user-management" element={<UserManagement />} />
          </Route>
          
          {/* Shipment Routes accessible to all procurement roles */}
          <Route path="shipment/documents/:shipmentId" element={<DocumentValidation />} />
          <Route path="shipment/exceptions/:shipmentId" element={<ExceptionHandling />} />
          <Route path="shipment/customs/:shipmentId" element={<CustomsFiling />} />
          <Route path="shipment/tracking/:shipmentId" element={<ShipmentTracking />} />
          <Route path="shipment/dashboard" element={<ShipmentDashboard />} />
          <Route path="shipment/documents" element={<DocumentManagement />} />
          <Route path="shipment/details/:shipmentId" element={<ShipmentDetails />} />
          <Route path="shipment/automated-exceptions" element={<AutomatedExceptionManagement />} />
          <Route path="shipment/supplier-performance" element={<SupplierPerformanceAnalysis />} />
          <Route path="shipment/automated-reporting" element={<AutomatedReporting />} />
          <Route path="shipment/customs" element={<ShipmentDashboard />} />
        </Route>
      </Route>
      
      {/* Catch-all redirect */}
      <Route path="*" element={
        <Navigate 
          to={
            !isAuthenticated ? '/login' :
            user?.role === 'Vendor' ? 
              (user.status === 'pending' && !user.onboardingCompleted ? '/vendor-onboarding' : '/vendor-dashboard') :
              '/'
          } 
          replace 
        />
      } />
    </Routes>
  );
}

export default App;