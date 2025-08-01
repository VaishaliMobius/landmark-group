import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Requisitions from './pages/Requisitions';
import RequisitionFormSubmit from './components/requisitions/RequisitionFormSubmit';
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
import CustomsManagement from './pages/shipment/CustomsManagement';

// Audit Log
import AuditLog from './pages/AuditLog';
import Ontology from './pages/ontology/Ontology';
import PurchaseOrderForm from './pages/p2p/PurchaseOrderForm';

// Permission Management
import UserPermissionManagement from './pages/UserPermissionManagement';
import RoleManagement from './pages/RoleManagement';
import UnauthorizedPage from './pages/UnauthorizedPage';
import DynamicDashboard from './pages/DynamicDashboard';

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register-vendor" element={<VendorRegistration />} />
      <Route path="/vendor-portal" element={<VendorOnboardingPortal />} />
      <Route path="/ontology" element={<Ontology />} />


      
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
      <Route element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager', 'Procurement Officer', 'Finance Controller']} />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DynamicDashboard />} />
          <Route path="requisitions" element={<ProtectedRoute allowedRoles={['Procurement Officer','Administrator']} element={<Requisitions />} />} />
          <Route path="requisitions-form" element={<ProtectedRoute allowedRoles={['Procurement Officer','Administrator']} element={<RequisitionFormSubmit/>} />} />
          <Route path="purchase-orders" element={<ProtectedRoute allowedRoles={['Procurement Officer','Administrator']} element={<PurchaseOrders />} />} />
          <Route path="purchase-orders-form" element={<ProtectedRoute allowedRoles={['Procurement Officer','Administrator']} element={<PurchaseOrderForm />} />} />
          <Route path="vendors" element={<ProtectedRoute allowedRoles={['Procurement Officer', 'Procurement Manager','Administrator']} element={<Vendors />} />} />
          <Route path="invoices" element={<ProtectedRoute allowedRoles={['Finance Controller']} element={<Invoices />} />} />
          <Route path="approvals" element={<ProtectedRoute allowedRoles={['Procurement Manager', 'Finance Controller']} element={<ApprovalCenter />} />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="audit-log" element={<ProtectedRoute allowedRoles={['Administrator', 'Finance Controller']} element={<AuditLog />} />} />
          
          {/* Permission Management Routes */}
          <Route path="user-permissions" element={<ProtectedRoute allowedRoles={['Administrator']} element={<UserPermissionManagement />} />} />
          <Route path="role-management" element={<ProtectedRoute allowedRoles={['Administrator']} element={<RoleManagement />} />} />
          <Route path="unauthorized" element={<UnauthorizedPage />} />
          
          {/* P2P Process Routes */}
          <Route path="three-way-matching" element={<ProtectedRoute allowedRoles={['Finance Controller']} element={<ThreeWayMatching />} />} />
          <Route path="payment-processing" element={<ProtectedRoute allowedRoles={['Finance Controller']} element={<PaymentProcessing />} />} />
          <Route path="goods-receipt" element={<ProtectedRoute allowedRoles={['Procurement Officer']} element={<GoodsReceipt />} />} />
          <Route path="purchase-order-approval" element={<ProtectedRoute allowedRoles={['Procurement Manager']} element={<PurchaseOrderApproval />} />} />
          
          {/* Analytics Routes */}
          <Route path="executive-dashboard" element={<ProtectedRoute allowedRoles={['Procurement Manager', 'Administrator']} element={<ExecutiveDashboard />} />} />
          <Route path="predictive-analytics" element={<ProtectedRoute allowedRoles={['Procurement Manager']} element={<PredictiveAnalytics />} />} />
          <Route path="self-service-bi" element={<ProtectedRoute allowedRoles={['Procurement Manager']} element={<SelfServiceBI />} />} />
          
          {/* Vendor Management Routes */}
          <Route path="contract-management" element={<ProtectedRoute allowedRoles={['Procurement Officer', 'Procurement Manager', 'Administrator']} element={<ContractManagement />} />} />
          <Route path="vendor-onboarding-dashboard" element={<ProtectedRoute allowedRoles={['Procurement Manager', 'Administrator']} element={<VendorOnboardingDashboard />} />} />
          
          {/* Shipment Management Routes */}
          <Route path="shipment/dashboard/create" element={<ProtectedRoute allowedRoles={['Administrator']} element={<ShipmentCreation />} />} />
          <Route path="shipment/documents/:shipmentId" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<DocumentValidation />} />} />
          <Route path="shipment/exceptions/:shipmentId" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<ExceptionHandling />} />} />
          <Route path="shipment/customs/:shipmentId" element={<ProtectedRoute allowedRoles={['Administrator']} element={<CustomsFiling />} />} />
          <Route path="shipment/tracking/:shipmentId" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<ShipmentTracking />} />} />
          <Route path="shipment/dashboard" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<ShipmentDashboard />} />} />
          <Route path="shipment/documents" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<DocumentManagement />} />} />
          <Route path="shipment/details/:shipmentId" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<ShipmentDetails />} />} />
          <Route path="shipment/automated-exceptions" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<AutomatedExceptionManagement />} />} />
          <Route path="shipment/supplier-performance" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<SupplierPerformanceAnalysis />} />} />
          <Route path="shipment/automated-reporting" element={<ProtectedRoute allowedRoles={['Administrator', 'Procurement Manager']} element={<AutomatedReporting />} />} />
          <Route path="shipment/dashboard-customization" element={<ProtectedRoute allowedRoles={['Administrator']} element={<DashboardCustomization />} />} />
          <Route path="shipment/user-management" element={<ProtectedRoute allowedRoles={['Administrator']} element={<UserManagement />} />} />
          <Route path="shipment/customs" element={<ProtectedRoute allowedRoles={['Administrator']} element={<CustomsManagement />} />} />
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