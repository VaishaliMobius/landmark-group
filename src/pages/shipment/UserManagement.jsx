import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  Shield, 
  Key, 
  Mail, 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Lock, 
  Unlock, 
  RefreshCw, 
  X,
  Save,
  Eye,
  EyeOff,
  UserPlus,
  Settings,
  AlertTriangle,
  FileText,
  Package,
  Truck,
  Globe,
  BarChart2,
  Zap,
  Download,
  Upload,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

// Define user roles and their permissions
const userRoles = [
  {
    id: 'administrator',
    name: 'Administrator',
    description: 'Full system access with all permissions',
    permissions: [
      'view_shipment', 'create_shipment', 'edit_shipment', 'delete_shipment',
      'view_document', 'upload_document', 'verify_document', 'delete_document',
      'view_exception', 'create_exception', 'resolve_exception',
      'view_customs', 'edit_customs', 'file_customs',
      'view_analytics', 'create_report', 'schedule_report',
      'manage_users', 'manage_roles', 'configure_system',
      'view_supplier_performance', 'edit_automation_rules'
    ]
  },
  {
    id: 'logistics_manager',
    name: 'Logistics Manager',
    description: 'Manages logistics operations and team members',
    permissions: [
      'view_shipment', 'create_shipment', 'edit_shipment',
      'view_document', 'upload_document', 'verify_document',
      'view_exception', 'create_exception', 'resolve_exception',
      'view_customs', 'edit_customs',
      'view_analytics', 'create_report',
      'view_supplier_performance'
    ]
  },
  {
    id: 'logistics_coordinator',
    name: 'Logistics Coordinator',
    description: 'Handles day-to-day shipment operations',
    permissions: [
      'view_shipment', 'create_shipment', 'edit_shipment',
      'view_document', 'upload_document',
      'view_exception', 'create_exception',
      'view_customs',
      'view_analytics'
    ]
  },
  {
    id: 'customs_specialist',
    name: 'Customs Specialist',
    description: 'Focuses on customs compliance and documentation',
    permissions: [
      'view_shipment',
      'view_document', 'upload_document', 'verify_document',
      'view_customs', 'edit_customs', 'file_customs',
      'view_analytics'
    ]
  },
  {
    id: 'finance_user',
    name: 'Finance User',
    description: 'Access to financial aspects of shipments',
    permissions: [
      'view_shipment',
      'view_document',
      'view_customs',
      'view_analytics', 'create_report'
    ]
  },
  {
    id: 'supplier_user',
    name: 'Supplier User',
    description: 'External supplier with limited access',
    permissions: [
      'view_shipment',
      'view_document', 'upload_document',
      'view_exception'
    ]
  },
  {
    id: 'read_only_user',
    name: 'Read Only User',
    description: 'View-only access to shipment data',
    permissions: [
      'view_shipment',
      'view_document',
      'view_exception',
      'view_customs',
      'view_analytics'
    ]
  }
];

// Mock users data
const mockUsers = [
  {
    id: 'user-1',
    name: 'John Anderson',
    email: 'john.anderson@landmark.com',
    role: 'administrator',
    department: 'IT',
    status: 'active',
    lastLogin: '2024-06-10T08:30:00Z',
    createdAt: '2023-01-15T10:00:00Z'
  },
  {
    id: 'user-2',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@landmark.com',
    role: 'logistics_manager',
    department: 'Logistics',
    status: 'active',
    lastLogin: '2024-06-09T14:45:00Z',
    createdAt: '2023-02-20T09:30:00Z'
  },
  {
    id: 'user-3',
    name: 'Michael Chen',
    email: 'michael.chen@landmark.com',
    role: 'logistics_coordinator',
    department: 'Logistics',
    status: 'active',
    lastLogin: '2024-06-10T10:15:00Z',
    createdAt: '2023-03-10T11:20:00Z'
  },
  {
    id: 'user-4',
    name: 'Jennifer Martinez',
    email: 'jennifer.martinez@landmark.com',
    role: 'customs_specialist',
    department: 'Compliance',
    status: 'active',
    lastLogin: '2024-06-08T16:30:00Z',
    createdAt: '2023-04-05T08:45:00Z'
  },
  {
    id: 'user-5',
    name: 'David Wilson',
    email: 'david.wilson@landmark.com',
    role: 'finance_user',
    department: 'Finance',
    status: 'active',
    lastLogin: '2024-06-07T09:20:00Z',
    createdAt: '2023-05-12T13:10:00Z'
  },
  {
    id: 'user-6',
    name: 'Lisa Wang',
    email: 'lisa.wang@techsupply.com',
    role: 'supplier_user',
    department: 'External',
    status: 'active',
    lastLogin: '2024-06-05T11:45:00Z',
    createdAt: '2023-06-18T10:30:00Z'
  },
  {
    id: 'user-7',
    name: 'Robert Johnson',
    email: 'robert.johnson@landmark.com',
    role: 'read_only_user',
    department: 'Audit',
    status: 'active',
    lastLogin: '2024-06-06T14:10:00Z',
    createdAt: '2023-07-22T09:15:00Z'
  },
  {
    id: 'user-8',
    name: 'Emily Davis',
    email: 'emily.davis@landmark.com',
    role: 'logistics_coordinator',
    department: 'Logistics',
    status: 'inactive',
    lastLogin: '2024-05-20T11:30:00Z',
    createdAt: '2023-08-15T08:45:00Z'
  }
];

function UserManagement() {
  const { user } = useAuthStore();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [expandedUsers, setExpandedUsers] = useState({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    password: '',
    confirmPassword: ''
  });
  
  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Load users on component mount
  useEffect(() => {
    // In a real app, this would fetch from an API
    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
  }, []);
  
  // Filter users when search term or filters change
  useEffect(() => {
    let filtered = [...users];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }
    
    // Apply department filter
    if (departmentFilter !== 'all') {
      filtered = filtered.filter(user => user.department === departmentFilter);
    }
    
    setFilteredUsers(filtered);
  }, [users, searchTerm, roleFilter, statusFilter, departmentFilter]);
  
  // Toggle user expansion
  const toggleUserExpansion = (userId) => {
    setExpandedUsers(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      // In a real app, this would fetch fresh data
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Handle create user
  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email || !newUser.role || !newUser.password || newUser.password !== newUser.confirmPassword) {
      return; // Validation would be more robust in a real app
    }
    
    // Create new user
    const newUserObj = {
      id: `user-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      department: newUser.department,
      status: 'active',
      lastLogin: null,
      createdAt: new Date().toISOString()
    };
    
    setUsers([newUserObj, ...users]);
    setShowCreateModal(false);
    
    // Reset form
    setNewUser({
      name: '',
      email: '',
      role: '',
      department: '',
      password: '',
      confirmPassword: ''
    });
  };
  
  // Handle edit user
  const handleEditUser = () => {
    if (!selectedUser) return;
    
    // Update user
    const updatedUsers = users.map(u => {
      if (u.id === selectedUser.id) {
        return selectedUser;
      }
      return u;
    });
    
    setUsers(updatedUsers);
    setShowEditModal(false);
    setSelectedUser(null);
  };
  
  // Handle delete user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };
  
  // Handle toggle user status
  const handleToggleUserStatus = (userId) => {
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          status: u.status === 'active' ? 'inactive' : 'active'
        };
      }
      return u;
    });
    
    setUsers(updatedUsers);
  };
  
  // Handle reset password
  const handleResetPassword = () => {
    // In a real app, this would call an API to reset the password
    setShowResetPasswordModal(false);
    setSelectedUser(null);
  };
  
  // Get unique departments
  const departments = [...new Set(users.map(u => u.department))];
  
  // Check if user has permission
  const hasPermission = (permission) => {
    if (!user) return false;
    
    // Find the user's role
    const userRole = userRoles.find(r => r.id === user.role);
    if (!userRole) return false;
    
    // Check if the role has the permission
    return userRole.permissions.includes(permission);
  };
  
  // Get role name by ID
  const getRoleName = (roleId) => {
    const role = userRoles.find(r => r.id === roleId);
    return role ? role.name : roleId;
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="mt-2 text-gray-600">Manage users, roles, and permissions</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-secondary"
          >
            {isRefreshing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Refreshing...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
            disabled={!hasPermission('manage_users')}
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Roles</option>
              {userRoles.map(role => (
                <option key={role.id} value={role.id}>{role.name}</option>
              ))}
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            
            <button
              type="button"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="btn-secondary"
            >
              <Filter className="w-4 h-4 mr-2" />
              {showAdvancedFilters ? 'Hide Filters' : 'More Filters'}
            </button>
          </div>
        </div>
        
        {/* Advanced Filters */}
        {showAdvancedFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Department
                </label>
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Departments</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Login
                </label>
                <select className="input">
                  <option value="all">Any Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="never">Never Logged In</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Created Date
                </label>
                <select className="input">
                  <option value="all">Any Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="year">This Year</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setRoleFilter('all');
                  setStatusFilter('all');
                  setDepartmentFilter('all');
                  setShowAdvancedFilters(false);
                }}
                className="btn-secondary"
              >
                Reset All Filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Users List */}
      <div className="space-y-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div 
              key={user.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* User Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleUserExpansion(user.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status === 'active' ? (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        ) : (
                          <XCircle className="w-3 h-3 mr-1" />
                        )}
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Shield className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Role: {getRoleName(user.role)}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Department: {user.department}</span>
                      </div>
                      {user.lastLogin && (
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1 text-gray-400" />
                          <span>Last login: {new Date(user.lastLogin).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    {expandedUsers[user.id] ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
              
              {/* User Details (Expanded) */}
              {expandedUsers[user.id] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-200 p-4 bg-gray-50"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* User Details */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">User Details</h4>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Name:</span>
                            <span className="text-sm font-medium text-gray-900">{user.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Email:</span>
                            <span className="text-sm font-medium text-gray-900">{user.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Role:</span>
                            <span className="text-sm font-medium text-gray-900">{getRoleName(user.role)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Department:</span>
                            <span className="text-sm font-medium text-gray-900">{user.department}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Status:</span>
                            <span className={`text-sm font-medium ${
                              user.status === 'active' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {user.status === 'active' ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Created:</span>
                            <span className="text-sm font-medium text-gray-900">{new Date(user.createdAt).toLocaleDateString()}</span>
                          </div>
                          {user.lastLogin && (
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Last Login:</span>
                              <span className="text-sm font-medium text-gray-900">{new Date(user.lastLogin).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      {hasPermission('manage_users') && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(user);
                              setShowEditModal(true);
                            }}
                            className="btn-secondary text-sm"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleUserStatus(user.id);
                            }}
                            className="btn-secondary text-sm"
                          >
                            {user.status === 'active' ? (
                              <>
                                <Lock className="w-4 h-4 mr-1" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <Unlock className="w-4 h-4 mr-1" />
                                Activate
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(user);
                              setShowResetPasswordModal(true);
                            }}
                            className="btn-secondary text-sm"
                          >
                            <Key className="w-4 h-4 mr-1" />
                            Reset Password
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteUser(user.id);
                            }}
                            className="btn-danger text-sm"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {/* Permissions */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-900">Permissions</h4>
                        {hasPermission('manage_roles') && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(user);
                              setShowPermissionsModal(true);
                            }}
                            className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                          >
                            <Settings className="w-4 h-4 mr-1" />
                            Manage Permissions
                          </button>
                        )}
                      </div>
                      
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {/* Shipment Permissions */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-2">Shipment Management</h5>
                            <ul className="space-y-1">
                              {['view_shipment', 'create_shipment', 'edit_shipment', 'delete_shipment'].map(permission => {
                                const hasPermission = userRoles.find(r => r.id === user.role)?.permissions.includes(permission);
                                return (
                                  <li key={permission} className="flex items-center">
                                    {hasPermission ? (
                                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    ) : (
                                      <XCircle className="w-4 h-4 text-red-500 mr-2" />
                                    )}
                                    <span className="text-xs text-gray-700 capitalize">
                                      {permission.replace(/_/g, ' ')}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                          
                          {/* Document Permissions */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-2">Document Management</h5>
                            <ul className="space-y-1">
                              {['view_document', 'upload_document', 'verify_document', 'delete_document'].map(permission => {
                                const hasPermission = userRoles.find(r => r.id === user.role)?.permissions.includes(permission);
                                return (
                                  <li key={permission} className="flex items-center">
                                    {hasPermission ? (
                                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    ) : (
                                      <XCircle className="w-4 h-4 text-red-500 mr-2" />
                                    )}
                                    <span className="text-xs text-gray-700 capitalize">
                                      {permission.replace(/_/g, ' ')}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                          
                          {/* Customs Permissions */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-2">Customs & Compliance</h5>
                            <ul className="space-y-1">
                              {['view_customs', 'edit_customs', 'file_customs', 'view_exception', 'create_exception', 'resolve_exception'].map(permission => {
                                const hasPermission = userRoles.find(r => r.id === user.role)?.permissions.includes(permission);
                                return (
                                  <li key={permission} className="flex items-center">
                                    {hasPermission ? (
                                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    ) : (
                                      <XCircle className="w-4 h-4 text-red-500 mr-2" />
                                    )}
                                    <span className="text-xs text-gray-700 capitalize">
                                      {permission.replace(/_/g, ' ')}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                          
                          {/* Analytics Permissions */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-2">Analytics & Reporting</h5>
                            <ul className="space-y-1">
                              {['view_analytics', 'create_report', 'schedule_report', 'view_supplier_performance'].map(permission => {
                                const hasPermission = userRoles.find(r => r.id === user.role)?.permissions.includes(permission);
                                return (
                                  <li key={permission} className="flex items-center">
                                    {hasPermission ? (
                                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    ) : (
                                      <XCircle className="w-4 h-4 text-red-500 mr-2" />
                                    )}
                                    <span className="text-xs text-gray-700 capitalize">
                                      {permission.replace(/_/g, ' ')}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                        
                        {/* Admin Permissions */}
                        {userRoles.find(r => r.id === user.role)?.permissions.some(p => 
                          ['manage_users', 'manage_roles', 'configure_system', 'edit_automation_rules'].includes(p)
                        ) && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <h5 className="text-xs font-medium text-gray-700 mb-2">Administration</h5>
                            <ul className="space-y-1">
                              {['manage_users', 'manage_roles', 'configure_system', 'edit_automation_rules'].map(permission => {
                                const hasPermission = userRoles.find(r => r.id === user.role)?.permissions.includes(permission);
                                if (!hasPermission) return null;
                                return (
                                  <li key={permission} className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-xs text-gray-700 capitalize">
                                      {permission.replace(/_/g, ' ')}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-lg font-medium text-gray-900 mb-1">No Users Found</h2>
            <p className="text-gray-500 mb-6">
              {searchTerm || roleFilter !== 'all' || statusFilter !== 'all' || departmentFilter !== 'all' ? 
                'No users match your current filters. Try adjusting your search criteria.' : 
                'There are no users in the system yet.'}
            </p>
            {!searchTerm && roleFilter === 'all' && statusFilter === 'all' && departmentFilter === 'all' && (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
                disabled={!hasPermission('manage_users')}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add First User
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Create User Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New User</h2>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                    className="input"
                    placeholder="Enter full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    className="input"
                    placeholder="Enter email address"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                      className="input"
                    >
                      <option value="">Select a role...</option>
                      {userRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={newUser.department}
                      onChange={(e) => setNewUser({...newUser, department: e.target.value})}
                      className="input"
                      placeholder="Enter department"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={newUser.password}
                      onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                      className="input pr-10"
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={newUser.confirmPassword}
                      onChange={(e) => setNewUser({...newUser, confirmPassword: e.target.value})}
                      className="input pr-10"
                      placeholder="Confirm password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
                
                {newUser.role && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Shield className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Role Permissions</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <p className="mb-2">
                            {userRoles.find(r => r.id === newUser.role)?.description}
                          </p>
                          <p className="text-xs">
                            This role has access to: 
                            {userRoles.find(r => r.id === newUser.role)?.permissions.slice(0, 3).map(p => 
                              ` ${p.replace(/_/g, ' ')}`
                            ).join(', ')}
                            {userRoles.find(r => r.id === newUser.role)?.permissions.length > 3 && 
                              ` and ${userRoles.find(r => r.id === newUser.role)?.permissions.length - 3} more...`
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateUser}
                  disabled={!newUser.name || !newUser.email || !newUser.role || !newUser.password || newUser.password !== newUser.confirmPassword}
                  className="btn-primary"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create User
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Edit User</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={selectedUser.name}
                    onChange={(e) => setSelectedUser({...selectedUser, name: e.target.value})}
                    className="input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={selectedUser.email}
                    onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                    className="input"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <select
                      value={selectedUser.role}
                      onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                      className="input"
                    >
                      {userRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={selectedUser.department}
                      onChange={(e) => setSelectedUser({...selectedUser, department: e.target.value})}
                      className="input"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={selectedUser.status}
                    onChange={(e) => setSelectedUser({...selectedUser, status: e.target.value})}
                    className="input"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                
                {selectedUser.role && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Shield className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Role Permissions</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <p className="mb-2">
                            {userRoles.find(r => r.id === selectedUser.role)?.description}
                          </p>
                          <p className="text-xs">
                            This role has access to: 
                            {userRoles.find(r => r.id === selectedUser.role)?.permissions.slice(0, 3).map(p => 
                              ` ${p.replace(/_/g, ' ')}`
                            ).join(', ')}
                            {userRoles.find(r => r.id === selectedUser.role)?.permissions.length > 3 && 
                              ` and ${userRoles.find(r => r.id === selectedUser.role)?.permissions.length - 3} more...`
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedUser(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleEditUser}
                  className="btn-primary"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Reset Password Modal */}
      {showResetPasswordModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Reset Password</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowResetPasswordModal(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Reset Password Confirmation</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>Are you sure you want to reset the password for {selectedUser.name}?</p>
                        <p className="mt-1">This will generate a new temporary password and send it to the user's email address.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={selectedUser.email}
                    readOnly
                    className="input bg-gray-50"
                  />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowResetPasswordModal(false);
                    setSelectedUser(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleResetPassword}
                  className="btn-primary"
                >
                  <Key className="w-4 h-4 mr-2" />
                  Reset Password
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Permissions Modal */}
      {showPermissionsModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Manage Permissions</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowPermissionsModal(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center">
                  <User className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-lg font-medium text-gray-900">{selectedUser.name}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Current Role: {getRoleName(selectedUser.role)}
                </p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assign Role
                  </label>
                  <select
                    value={selectedUser.role}
                    onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                    className="input"
                  >
                    {userRoles.map(role => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                  <p className="mt-1 text-sm text-gray-500">
                    {userRoles.find(r => r.id === selectedUser.role)?.description}
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Role Permissions</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Shipment Permissions */}
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                        <Package className="w-4 h-4 mr-1 text-gray-500" />
                        Shipment Management
                      </h4>
                      <ul className="space-y-1">
                        {['view_shipment', 'create_shipment', 'edit_shipment', 'delete_shipment'].map(permission => {
                          const hasPermission = userRoles.find(r => r.id === selectedUser.role)?.permissions.includes(permission);
                          return (
                            <li key={permission} className="flex items-center">
                              {hasPermission ? (
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 mr-2" />
                              )}
                              <span className="text-xs text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    
                    {/* Document Permissions */}
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                        <FileText className="w-4 h-4 mr-1 text-gray-500" />
                        Document Management
                      </h4>
                      <ul className="space-y-1">
                        {['view_document', 'upload_document', 'verify_document', 'delete_document'].map(permission => {
                          const hasPermission = userRoles.find(r => r.id === selectedUser.role)?.permissions.includes(permission);
                          return (
                            <li key={permission} className="flex items-center">
                              {hasPermission ? (
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 mr-2" />
                              )}
                              <span className="text-xs text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    
                    {/* Exception Permissions */}
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-1 text-gray-500" />
                        Exception Management
                      </h4>
                      <ul className="space-y-1">
                        {['view_exception', 'create_exception', 'resolve_exception'].map(permission => {
                          const hasPermission = userRoles.find(r => r.id === selectedUser.role)?.permissions.includes(permission);
                          return (
                            <li key={permission} className="flex items-center">
                              {hasPermission ? (
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 mr-2" />
                              )}
                              <span className="text-xs text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    
                    {/* Customs Permissions */}
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                        <Globe className="w-4 h-4 mr-1 text-gray-500" />
                        Customs & Compliance
                      </h4>
                      <ul className="space-y-1">
                        {['view_customs', 'edit_customs', 'file_customs'].map(permission => {
                          const hasPermission = userRoles.find(r => r.id === selectedUser.role)?.permissions.includes(permission);
                          return (
                            <li key={permission} className="flex items-center">
                              {hasPermission ? (
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 mr-2" />
                              )}
                              <span className="text-xs text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    
                    {/* Analytics Permissions */}
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                        <BarChart2 className="w-4 h-4 mr-1 text-gray-500" />
                        Analytics & Reporting
                      </h4>
                      <ul className="space-y-1">
                        {['view_analytics', 'create_report', 'schedule_report', 'view_supplier_performance'].map(permission => {
                          const hasPermission = userRoles.find(r => r.id === selectedUser.role)?.permissions.includes(permission);
                          return (
                            <li key={permission} className="flex items-center">
                              {hasPermission ? (
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 mr-2" />
                              )}
                              <span className="text-xs text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    
                    {/* Admin Permissions */}
                    <div>
                      <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                        <Settings className="w-4 h-4 mr-1 text-gray-500" />
                        Administration
                      </h4>
                      <ul className="space-y-1">
                        {['manage_users', 'manage_roles', 'configure_system', 'edit_automation_rules'].map(permission => {
                          const hasPermission = userRoles.find(r => r.id === selectedUser.role)?.permissions.includes(permission);
                          return (
                            <li key={permission} className="flex items-center">
                              {hasPermission ? (
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 mr-2" />
                              )}
                              <span className="text-xs text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Zap className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Role-Based Access Control</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>Changing a user's role will automatically update their permissions based on the selected role's access level.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowPermissionsModal(false);
                    setSelectedUser(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleEditUser}
                  className="btn-primary"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;