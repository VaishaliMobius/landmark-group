import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, ShoppingCart, Users, Receipt, CheckCircle, BarChart3, Settings, Building2, X, User, CreditCard, TrendingUp, UserPlus, Package, DollarSign, Zap, LineChart, PieChart, MessageSquare, Contact as FileContract, ChevronUp, ChevronDown, Truck, FileSearch, AlertTriangle, Globe, Activity, FileBarChart,Shield } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { user } = useAuthStore();
  
  // Define role constants for cleaner checks
  const ROLES = {
    VENDOR: 'Vendor',
    PROCUREMENT_OFFICER: 'Procurement Officer',
    PROCUREMENT_MANAGER: 'Procurement Manager',
    ADMINISTRATOR: 'Administrator',
    FINANCE_CONTROLLER: 'Finance Controller'
  };
  
  const isVendor = user?.role === ROLES.VENDOR;
  const isProcurementManager = user?.role === ROLES.PROCUREMENT_MANAGER;
  const isAdmin = user?.role === ROLES.ADMINISTRATOR;
  const isFinanceController = user?.role === ROLES.FINANCE_CONTROLLER;
  const isProcurementOfficer = user?.role === ROLES.PROCUREMENT_OFFICER;

  const adminNavigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Requisitions', href: '/requisitions', icon: FileText, allowedRoles: [ROLES.PROCUREMENT_OFFICER] },
    { name: 'Purchase Orders', href: '/purchase-orders', icon: ShoppingCart, allowedRoles: [ROLES.PROCUREMENT_OFFICER] },
    { 
      name: 'Vendors', 
      icon: Users,
      allowedRoles: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER],
      children: [
        { name: 'Vendor Directory', href: '/vendors', icon: Users, allowedRoles: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR] },
        // { name: 'Onboarding', href: '/vendor-onboarding-dashboard', icon: UserPlus, allowedRoles: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR] },
        { name: 'Contract Management', href: '/contract-management', icon: FileContract, allowedRoles: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR] }
      ]
    },
    { 
      name: 'Procure-to-Pay', 
      icon: Package,
      children: [
        { name: 'Goods Receipt', href: '/goods-receipt', icon: Package, allowedRoles: [ROLES.PROCUREMENT_OFFICER] },
        { name: 'Invoices', href: '/invoices', icon: Receipt, allowedRoles: [ROLES.FINANCE_CONTROLLER] },
        { name: 'Approvals', href: '/approvals', icon: CheckCircle, allowedRoles: [ROLES.PROCUREMENT_MANAGER, ROLES.FINANCE_CONTROLLER] },
        { name: 'PO Approval', href: '/purchase-order-approval', icon: CheckCircle, allowedRoles: [ROLES.PROCUREMENT_MANAGER] },
        { name: '3-Way Matching', href: '/three-way-matching', icon: CheckCircle, allowedRoles: [ROLES.FINANCE_CONTROLLER] },
        { name: 'Payment Processing', href: '/payment-processing', icon: DollarSign, allowedRoles: [ROLES.FINANCE_CONTROLLER] }
      ]
    },
    { 
      name: 'Shipment Management', 
      icon: Truck,
      allowedRoles: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER],
      children: [
        { name: 'Shipment Dashboard', href: '/shipment/dashboard', icon: LayoutDashboard, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER] },
        // { name: 'Create Shipment', href: '/shipment/create', icon: Package, allowedRoles: [ROLES.ADMINISTRATOR] },
        { name: 'Document Management', href: '/shipment/documents', icon: FileSearch, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER] },
        { name: 'Exception Management', href: '/shipment/automated-exceptions', icon: AlertTriangle, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER] },
        { name: 'Supplier Performance', href: '/shipment/supplier-performance', icon: TrendingUp, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER] },
        { name: 'Customs Management', href: '/shipment/customs', icon: Globe, allowedRoles: [ROLES.ADMINISTRATOR] },
        { name: 'Automated Reporting', href: '/shipment/automated-reporting', icon: Activity, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER] },
        { name: 'Dashboard Customization', href: '/shipment/dashboard-customization', icon: Settings, allowedRoles: [ROLES.ADMINISTRATOR] },
        { name: 'User Management', href: '/shipment/user-management', icon: Users, allowedRoles: [ROLES.ADMINISTRATOR] }
      ]
    },
    { 
      name: 'Analytics', 
      icon: BarChart3,
      allowedRoles: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR],
      children: [
        { name: 'Executive Dashboard', href: '/executive-dashboard', icon: PieChart, allowedRoles: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR] },
        { name: 'Predictive Analytics', href: '/predictive-analytics', icon: LineChart, allowedRoles: [ROLES.PROCUREMENT_MANAGER] },
        { name: 'Self-Service BI', href: '/self-service-bi', icon: Zap, allowedRoles: [ROLES.PROCUREMENT_MANAGER] }
      ]
    },
    { name: 'Reports', href: '/reports', icon: BarChart3, allowedRoles: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER] },
    { 
      name: 'Administration', 
      icon: Settings,
      allowedRoles: [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER],
      children: [
        { name: 'Settings', href: '/settings', icon: Settings, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER] },
        { name: 'Audit Log', href: '/audit-log', icon: FileBarChart, allowedRoles: [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER] },
        { name: 'User Permissions', href: '/user-permissions', icon: Shield, allowedRoles: [ROLES.ADMINISTRATOR] },
        { name: 'Role Management', href: '/role-management', icon: Users, allowedRoles: [ROLES.ADMINISTRATOR] }
      ]
    },
  ];
  
  const vendorNavigation = [
    { name: 'Dashboard', href: '/vendor-dashboard', icon: LayoutDashboard },
    { name: 'Purchase Orders', href: '/vendor-dashboard/orders', icon: ShoppingCart },
    { name: 'Invoices', href: '/vendor-dashboard/invoices', icon: Receipt },
    { name: 'Contracts', href: '/vendor-dashboard/contracts', icon: FileContract },
    { name: 'Performance', href: '/vendor-dashboard/performance', icon: TrendingUp },
    { name: 'Analytics', href: '/vendor-dashboard/analytics', icon: BarChart3 },
    { name: 'Profile', href: '/vendor-dashboard/profile', icon: User },
  ];

  const navigation = isVendor ? vendorNavigation : adminNavigation;

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' },
  };

  // State to track which sections are expanded
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionName) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  // Filter navigation items based on user role
  const filterNavItems = (items) => {
    return items.filter(item => {
      // If no allowedRoles specified, show to everyone
      if (!item.allowedRoles || item.allowedRoles.length === 0) return true;
      
      // Otherwise, check if user's role is in the allowedRoles
      return item.allowedRoles.includes(user?.role);
    });
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-screen bg-slate-900 border-r border-slate-700">
            {/* Fixed Header */}
            <div className="flex items-center flex-shrink-0 px-4 p-4 border-b border-slate-700">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div className="ml-3">
                  <h1 className="text-xl font-bold text-white">Landmark</h1>
                  <p className="text-xs text-slate-400">Procurement System</p>
                </div>
              </div>
            </div>
            {/* Scrollable Navigation */}
            <div className="flex-1 overflow-hidden">
              <nav className="h-full px-2 pb-4 mt-4 space-y-1 overflow-y-auto scrollbar-hide">
                {navigation.map((item) => {
                  const hasChildren = item.children && item.children.length > 0;
                  const filteredChildren = hasChildren ? filterNavItems(item.children) : [];
                  const hasAccessibleChildren = filteredChildren.length > 0;
                  
                  // Skip items with no accessible children
                  if (hasChildren && !hasAccessibleChildren) return null;
                  
                  // Skip admin-only items for non-admin users
                  if (item.adminOnly && !isProcurementManager) return null;
                  
                  const isActive = hasChildren 
                    ? filteredChildren.some(child => location.pathname === child.href || location.pathname.startsWith(child.href))
                    : location.pathname === item.href || (item.href !== '/' && item.href !== '/vendor-dashboard' && location.pathname.startsWith(item.href));
                  
                  return hasChildren ? (
                    <div key={item.name}>
                      <button
                        onClick={() => toggleSection(item.name)}
                        className={`group w-full flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <item.icon
                          className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors ${
                            isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                          }`}
                        />
                        <span className="flex-1 text-left">{item.name}</span>
                        {expandedSections[item.name] ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      
                      <AnimatePresence>
                        {expandedSections[item.name] && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-8 mt-1 space-y-1"
                          >
                            {filteredChildren.map(child => {
                              const childIsActive = location.pathname === child.href || 
                                                  (child.href !== '/' && child.href !== '/vendor-dashboard' && location.pathname.startsWith(child.href));
                              
                              return (
                                <NavLink
                                  key={child.name}
                                  to={child.href}
                                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                                    childIsActive
                                      ? 'bg-blue-500 text-white shadow-md'
                                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                  }`}
                                >
                                  <child.icon
                                    className={`mr-3 flex-shrink-0 h-4 w-4 transition-colors ${
                                      childIsActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                                    }`}
                                  />
                                  {child.name}
                                </NavLink>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <item.icon
                        className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                      {item.name}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
            {/* Footer */}
            <div className="flex-shrink-0 px-4 py-4 border-t border-slate-700">
              <div className="text-xs text-slate-400">
                <p>&copy; {new Date().getFullYear()} Procurement System</p>
                <p>Version 1.0.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 shadow-xl lg:hidden"
          >
            <div className="flex flex-col h-full">
              {/* Fixed Header */}
              <div className="flex items-center justify-between flex-shrink-0 px-4 py-4 border-b border-slate-700">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-3">
                    <h1 className="text-xl font-bold text-white">Landmark</h1>
                    <p className="text-xs text-slate-400">Procurement System</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="ml-1 flex items-center justify-center h-10 w-10 rounded-full hover:bg-slate-800"
                >
                  <X className="h-6 w-6 text-slate-400" />
                </button>
              </div>
              {/* Scrollable Navigation */}
              <div className="flex-1 overflow-hidden">
                <nav className="h-full px-2 py-4 space-y-1 overflow-y-auto scrollbar-hide">
                  {navigation.map((item) => {
                    const hasChildren = item.children && item.children.length > 0;
                    const filteredChildren = hasChildren ? filterNavItems(item.children) : [];
                    const hasAccessibleChildren = filteredChildren.length > 0;
                    
                    // Skip items with no accessible children
                    if (hasChildren && !hasAccessibleChildren) return null;
                    
                    // Skip admin-only items for non-admin users
                    if (item.adminOnly && !isProcurementManager) return null;
                    
                    const isActive = hasChildren 
                      ? filteredChildren.some(child => location.pathname === child.href || location.pathname.startsWith(child.href))
                      : location.pathname === item.href || (item.href !== '/' && item.href !== '/vendor-dashboard' && location.pathname.startsWith(item.href));
                    
                    return hasChildren ? (
                      <div key={item.name}>
                        <button
                          onClick={() => toggleSection(item.name)}
                          className={`group w-full flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                            isActive
                              ? 'bg-blue-600 text-white shadow-lg'
                              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <item.icon
                            className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors ${
                              isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                            }`}
                          />
                          <span className="flex-1 text-left">{item.name}</span>
                          {expandedSections[item.name] ? (
                            <ChevronUp className="w-4 h-4 text-slate-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                        
                        <AnimatePresence>
                          {expandedSections[item.name] && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-8 mt-1 space-y-1"
                            >
                              {filteredChildren.map(child => {
                                const childIsActive = location.pathname === child.href || 
                                                    (child.href !== '/' && child.href !== '/vendor-dashboard' && location.pathname.startsWith(child.href));
                                
                                return (
                                  <NavLink
                                    key={child.name}
                                    to={child.href}
                                    onClick={onClose}
                                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                                      childIsActive
                                        ? 'bg-blue-500 text-white shadow-md'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                    }`}
                                  >
                                    <child.icon
                                      className={`mr-3 flex-shrink-0 h-4 w-4 transition-colors ${
                                        childIsActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                                      }`}
                                    />
                                    {child.name}
                                  </NavLink>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <NavLink
                        key={item.name}
                        to={item.href}
                        onClick={onClose}
                        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <item.icon
                          className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors ${
                            isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                          }`}
                        />
                        {item.name}
                      </NavLink>
                    );
                  })}
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;