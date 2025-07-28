import { ROLES } from '../stores/authStore';

/**
 * Permission matrix defining which roles have access to which routes
 * This is used for both route protection and UI navigation visibility
 */
export const PERMISSION_MATRIX = {
  // Dashboard
  '/': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER, ROLES.PROCUREMENT_OFFICER, ROLES.FINANCE_CONTROLLER],
  
  // P2P Process
  '/requisitions': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/purchase-orders': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/purchase-order-approval': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/approvals': [ROLES.PROCUREMENT_MANAGER, ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  '/goods-receipt': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/invoices': [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  '/three-way-matching': [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  '/payment-processing': [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  
  // Vendor Management
  '/vendors': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/vendor-onboarding-dashboard': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/contract-management': [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Analytics
  '/executive-dashboard': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/predictive-analytics': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  '/self-service-bi': [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Shipment Management
  '/shipment/dashboard': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  '/shipment/create': [ROLES.ADMINISTRATOR],
  '/shipment/documents': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  '/shipment/automated-exceptions': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  '/shipment/supplier-performance': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  '/shipment/customs': [ROLES.ADMINISTRATOR],
  '/shipment/automated-reporting': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  '/shipment/dashboard-customization': [ROLES.ADMINISTRATOR],
  '/shipment/user-management': [ROLES.ADMINISTRATOR],
  
  // Administration
  '/settings': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER, ROLES.FINANCE_CONTROLLER, ROLES.PROCUREMENT_OFFICER],
  '/reports': [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER, ROLES.FINANCE_CONTROLLER, ROLES.PROCUREMENT_OFFICER],
  '/audit-log': [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER],
  
  // Vendor Routes
  '/vendor-dashboard': [ROLES.VENDOR],
  '/vendor-dashboard/orders': [ROLES.VENDOR],
  '/vendor-dashboard/invoices': [ROLES.VENDOR],
  '/vendor-dashboard/contracts': [ROLES.VENDOR],
  '/vendor-dashboard/performance': [ROLES.VENDOR],
  '/vendor-dashboard/analytics': [ROLES.VENDOR],
  '/vendor-dashboard/profile': [ROLES.VENDOR],
};

/**
 * Permission definitions for specific actions in the system
 * This is used for UI element visibility and action enablement
 */
export const ACTION_PERMISSIONS = {
  // Requisition Permissions
  CREATE_REQUISITION: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  EDIT_REQUISITION: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  DELETE_REQUISITION: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  APPROVE_REQUISITION: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Purchase Order Permissions
  CREATE_PO: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  EDIT_PO: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  DELETE_PO: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  APPROVE_PO: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Goods Receipt Permissions
  CREATE_GOODS_RECEIPT: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Invoice Permissions
  PROCESS_INVOICE: [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  APPROVE_INVOICE: [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  CREATE_INVOICE: [ROLES.VENDOR, ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  
  // Payment Permissions
  PROCESS_PAYMENT: [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR],
  
  // Vendor Management Permissions
  CREATE_VENDOR: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  EDIT_VENDOR: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  DELETE_VENDOR: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  APPROVE_VENDOR: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Contract Management Permissions
  CREATE_CONTRACT: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  APPROVE_CONTRACT: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  
  // Shipment Permissions
  CREATE_SHIPMENT: [ROLES.ADMINISTRATOR],
  TRACK_SHIPMENT: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
  MANAGE_DOCUMENTS: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  MANAGE_EXCEPTIONS: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
  MANAGE_CUSTOMS: [ROLES.ADMINISTRATOR],
  
  // System Administration
  MANAGE_USERS: [ROLES.ADMINISTRATOR],
  VIEW_AUDIT_LOG: [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER],
  CONFIGURE_SYSTEM: [ROLES.ADMINISTRATOR],
};

/**
 * Check if a user has permission for a specific action
 * @param {string} action - The action to check permission for
 * @param {string} userRole - The user's role
 * @returns {boolean} - Whether the user has permission
 */
export const hasActionPermission = (action, userRole) => {
  if (!ACTION_PERMISSIONS[action] || !userRole) {
    return false;
  }
  
  return ACTION_PERMISSIONS[action].includes(userRole);
};

/**
 * Check if a user has access to a specific route
 * @param {string} route - The route to check access for
 * @param {string} userRole - The user's role
 * @returns {boolean} - Whether the user has access
 */
export const hasRouteAccess = (route, userRole) => {
  if (!userRole) return false;
  
  // Check for exact route match
  if (PERMISSION_MATRIX[route] && PERMISSION_MATRIX[route].includes(userRole)) {
    return true;
  }
  
  // Check for parent routes (for nested routes)
  for (const [path, roles] of Object.entries(PERMISSION_MATRIX)) {
    if (route.startsWith(path) && roles.includes(userRole)) {
      return true;
    }
  }
  
  return false;
};