import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  UserPlus, 
  UserX, 
  Shield, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  CheckCircle, 
  X, 
  Mail, 
  Phone, 
  Calendar, 
  Clock, 
  Settings, 
  Lock, 
  Unlock, 
  RefreshCw, 
  Save,
  Eye,
  EyeOff,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Plus,
  Loader2,
  Key
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

function UserManagement() {
  const navigate = useNavigate();
  const { user: currentUser } = useAuthStore();
  
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'Logistics Coordinator',
    department: 'Logistics',
    status: 'active'
  });
  const [isLoading, setIsLoading] = useState(true);
  const [expandedUsers, setExpandedUsers] = useState({});
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Define user roles and their permissions
  const userRoles = [
    {
      id: 'administrator',
      name: 'Administrator',
      description: 'Full system access with all permissions',
      permissions: [
        'create_shipment', 'edit_shipment', 'delete_shipment',
        'manage_documents', 'validate_documents',
        'manage_exceptions', 'resolve_exceptions',
        'manage_customs', 'file_customs',
        'track_shipments', 'view_analytics',
        'create_reports', 'schedule_reports',
        'customize_dashboard', 'manage_users',
        'configure_system', 'view_audit_logs'
      ]
    },
    {
      id: 'logistics_manager',
      name: 'Logistics Manager',
      description: 'Manages logistics operations and team members',
      permissions: [
        'create_shipment', 'edit_shipment',
        'manage_documents', 'validate_documents',
        'manage_exceptions', 'resolve_exceptions',
        'manage_customs', 'file_customs',
        'track_shipments', 'view_analytics',
        'create_reports', 'schedule_reports',
        'customize_dashboard'
      ]
    },
    {
      id: 'logistics_coordinator',
      name: 'Logistics Coordinator',
      description: 'Handles day-to-day shipment operations',
      permissions: [
        'create_shipment', 'edit_shipment',
        'manage_documents', 'validate_documents',
        'manage_exceptions', 'resolve_exceptions',
        'track_shipments', 'view_analytics'
      ]
    },
    {
      id: 'customs_specialist',
      name: 'Customs Specialist',
      description: 'Focuses on customs compliance and documentation',
      permissions: [
        'view_shipment',
        'manage_documents', 'validate_documents',
        'manage_customs', 'file_customs',
        'track_shipments', 'view_analytics'
      ]
    },
    {
      id: 'finance_user',
      name: 'Finance User',
      description: 'Access to financial aspects of shipments',
      permissions: [
        'view_shipment',
        'view_documents',
        'track_shipments', 'view_analytics',
        'create_reports'
      ]
    },
    {
      id: 'supplier_user',
      name: 'Supplier User',
      description: 'External supplier with limited access',
      permissions: [
        'view_shipment',
        'upload_documents',
        'track_shipments'
      ]
    },
    {
      id: 'read_only',
      name: 'Read Only User',
      description: 'View-only access to shipment data',
      permissions: [
        'view_shipment',
        'view_documents',
        'track_shipments'
      ]
    }
  ];
  
  // Define departments
  const departments = [
    'Logistics',
    'Operations',
    'Finance',
    'Procurement',
    'Compliance',
    'IT',
    'External'
  ];
  
  // Generate mock users
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockUsers = [
        {
          id: 'user-1',
          name: 'John Anderson',
          email: 'john.anderson@landmark.com',
          role: 'Administrator',
          department: 'IT',
          status: 'active',
          lastLogin: '2024-06-10T08:30:00Z',
          createdAt: '2023-01-15T10:00:00Z'
        },
        {
          id: 'user-2',
          name: 'Sarah Wilson',
          email: 'sarah.wilson@landmark.com',
          role: 'Logistics Manager',
          department: 'Logistics',
          status: 'active',
          lastLogin: '2024-06-09T14:45:00Z',
          createdAt: '2023-02-20T09:15:00Z'
        },
        {
          id: 'user-3',
          name: 'Michael Chen',
          email: 'michael.chen@landmark.com',
          role: 'Logistics Coordinator',
          department: 'Logistics',
          status: 'active',
          lastLogin: '2024-06-10T10:15:00Z',
          createdAt: '2023-03-10T11:30:00Z'
        },
        {
          id: 'user-4',
          name: 'Jennifer Martinez',
          email: 'jennifer.martinez@landmark.com',
          role: 'Customs Specialist',
          department: 'Compliance',
          status: 'active',
          lastLogin: '2024-06-08T16:20:00Z',
          createdAt: '2023-04-05T14:00:00Z'
        },
        {
          id: 'user-5',
          name: 'David Wilson',
          email: 'david.wilson@landmark.com',
          role: 'Finance User',
          department: 'Finance',
          status: 'active',
          lastLogin: '2024-06-07T11:10:00Z',
          createdAt: '2023-05-12T09:30:00Z'
        },
        {
          id: 'user-6',
          name: 'Lisa Wang',
          email: 'lisa.wang@landmark.com',
          role: 'Logistics Coordinator',
          department: 'Operations',
          status: 'active',
          lastLogin: '2024-06-10T09:45:00Z',
          createdAt: '2023-06-18T13:15:00Z'
        },
        {
          id: 'user-7',
          name: 'Robert Johnson',
          email: 'robert.johnson@landmark.com',
          role: 'Read Only User',
          department: 'Procurement',
          status: 'inactive',
          lastLogin: '2024-05-20T14:30:00Z',
          createdAt: '2023-07-22T10:45:00Z'
        },
        {
          id: 'user-8',
          name: 'Global Electronics',
          email: 'contact@globalelectronics.com',
          role: 'Supplier User',
          department: 'External',
          status: 'active',
          lastLogin: '2024-06-09T08:15:00Z',
          createdAt: '2023-08-05T09:00:00Z'
        }
      ];
      
      setUsers(mockUsers);
      setFilteredUsers(mockUsers);
      setIsLoading(false);
    }, 1000);
  }, []);
  
  // Filter users when search term or filters change
  useEffect(() => {
    if (users.length > 0) {
      let filtered = [...users];
      
      // Apply search filter
      if (searchTerm) {
        filtered = filtered.filter(user => 
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.department.toLowerCase().includes(searchTerm.toLowerCase())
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
    }
  }, [users, searchTerm, roleFilter, statusFilter, departmentFilter]);
  
  // Toggle user expansion
  const toggleUserExpansion = (userId) => {
    setExpandedUsers(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };
  
  // Handle create user
  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email || !newUser.role) return;
    
    // Simulate API call
    setIsLoading(true);
    
    setTimeout(() => {
      const newUserId = `user-${Date.now()}`;
      
      const createdUser = {
        id: newUserId,
        ...newUser,
        lastLogin: null,
        createdAt: new Date().toISOString()
      };
      
      setUsers([createdUser, ...users]);
      setNewUser({
        name: '',
        email: '',
        role: 'Logistics Coordinator',
        department: 'Logistics',
        status: 'active'
      });
      
      setShowCreateModal(false);
      setIsLoading(false);
    }, 1000);
  };
  
  // Handle edit user
  const handleEditUser = () => {
    if (!selectedUser) return;
    
    // Simulate API call
    setIsLoading(true);
    
    setTimeout(() => {
      const updatedUsers = users.map(user => 
        user.id === selectedUser.id ? selectedUser : user
      );
      
      setUsers(updatedUsers);
      setSelectedUser(null);
      setShowEditModal(false);
      setIsLoading(false);
    }, 1000);
  };
  
  // Handle delete user
  const handleDeleteUser = () => {
    if (!selectedUser) return;
    
    // Simulate API call
    setIsLoading(true);
    
    setTimeout(() => {
      const updatedUsers = users.filter(user => user.id !== selectedUser.id);
      
      setUsers(updatedUsers);
      setSelectedUser(null);
      setShowDeleteModal(false);
      setIsLoading(false);
    }, 1000);
  };
  
  // Handle reset password
  const handleResetPassword = () => {
    if (!selectedUser || !newPassword) return;
    
    // Simulate API call
    setIsLoading(true);
    
    setTimeout(() => {
      // In a real app, this would call an API to reset the password
      
      setSelectedUser(null);
      setNewPassword('');
      setShowResetPasswordModal(false);
      setIsLoading(false);
      
      // Show success message
      alert('Password has been reset successfully');
    }, 1000);
  };
  
  // Get user role permissions
  const getUserPermissions = (roleName) => {
    const role = userRoles.find(r => r.name === roleName);
    return role ? role.permissions : [];
  };
  
  // Check if user has permission
  const hasPermission = (user, permission) => {
    const permissions = getUserPermissions(user.role);
    return permissions.includes(permission);
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'locked':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get role badge color
  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Administrator':
        return 'bg-purple-100 text-purple-800';
      case 'Logistics Manager':
        return 'bg-blue-100 text-blue-800';
      case 'Logistics Coordinator':
        return 'bg-green-100 text-green-800';
      case 'Customs Specialist':
        return 'bg-yellow-100 text-yellow-800';
      case 'Finance User':
        return 'bg-indigo-100 text-indigo-800';
      case 'Supplier User':
        return 'bg-orange-100 text-orange-800';
      case 'Read Only User':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString();
  };
  
  // Generate random password
  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };
  
  // Check if current user can manage users
  const canManageUsers = () => {
    return currentUser && currentUser.role === 'Administrator';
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
            onClick={() => setShowCreateModal(true)}
            disabled={!canManageUsers()}
            className={`btn-primary ${!canManageUsers() ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Create User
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
                placeholder="Search users by name, email, role..."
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
                <option key={role.id} value={role.name}>{role.name}</option>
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
              <option value="locked">Locked</option>
              <option value="pending">Pending</option>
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
                  {departments.map(department => (
                    <option key={department} value={department}>{department}</option>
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
                  <option value="never">Never</option>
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
                }}
                className="btn-secondary"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset Filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Users List */}
      {isLoading ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading users...</p>
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="space-y-4">
          {filteredUsers.map((user) => (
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
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(user.status)}`}>
                        {user.status === 'active' ? (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        ) : (
                          <X className="w-3 h-3 mr-1" />
                        )}
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Department: {user.department}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Last Login: {formatDate(user.lastLogin)}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Created: {formatDate(user.createdAt)}</span>
                      </div>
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
                          <div className="flex items-center">
                            <User className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-xs text-gray-500">Full Name</p>
                              <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Mail className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-xs text-gray-500">Email</p>
                              <p className="text-sm font-medium text-gray-900">{user.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Users className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-xs text-gray-500">Department</p>
                              <p className="text-sm font-medium text-gray-900">{user.department}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Shield className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-xs text-gray-500">Role</p>
                              <p className="text-sm font-medium text-gray-900">{user.role}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Activity Information */}
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Activity Information</h4>
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Last Login:</span>
                              <span className="text-sm font-medium text-gray-900">{formatDate(user.lastLogin)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Account Created:</span>
                              <span className="text-sm font-medium text-gray-900">{formatDate(user.createdAt)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Status:</span>
                              <span className={`text-sm font-medium ${
                                user.status === 'active' ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* User Actions */}
                      {canManageUsers() && (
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
                              setSelectedUser({
                                ...user,
                                status: user.status === 'active' ? 'inactive' : 'active'
                              });
                              setShowEditModal(true);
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
                              setShowDeleteModal(true);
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
                        {canManageUsers() && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(user);
                              setShowPermissionsModal(true);
                            }}
                            className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                          >
                            <Shield className="w-4 h-4 mr-1" />
                            View Details
                          </button>
                        )}
                      </div>
                      
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="space-y-2">
                          {/* Shipment Management */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-1">Shipment Management</h5>
                            <div className="flex flex-wrap gap-2">
                              {['create_shipment', 'edit_shipment', 'delete_shipment', 'view_shipment'].map(permission => (
                                <span 
                                  key={permission}
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                    hasPermission(user, permission) ? 
                                    'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-400 line-through'
                                  }`}
                                >
                                  {permission.replace(/_/g, ' ')}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Document Management */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-1">Document Management</h5>
                            <div className="flex flex-wrap gap-2">
                              {['manage_documents', 'validate_documents', 'view_documents', 'upload_documents'].map(permission => (
                                <span 
                                  key={permission}
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                    hasPermission(user, permission) ? 
                                    'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-400 line-through'
                                  }`}
                                >
                                  {permission.replace(/_/g, ' ')}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Exception Management */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-1">Exception Management</h5>
                            <div className="flex flex-wrap gap-2">
                              {['manage_exceptions', 'resolve_exceptions'].map(permission => (
                                <span 
                                  key={permission}
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                    hasPermission(user, permission) ? 
                                    'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-400 line-through'
                                  }`}
                                >
                                  {permission.replace(/_/g, ' ')}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Customs Management */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-1">Customs Management</h5>
                            <div className="flex flex-wrap gap-2">
                              {['manage_customs', 'file_customs'].map(permission => (
                                <span 
                                  key={permission}
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                    hasPermission(user, permission) ? 
                                    'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-400 line-through'
                                  }`}
                                >
                                  {permission.replace(/_/g, ' ')}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Analytics & Reporting */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-1">Analytics & Reporting</h5>
                            <div className="flex flex-wrap gap-2">
                              {['track_shipments', 'view_analytics', 'create_reports', 'schedule_reports', 'customize_dashboard'].map(permission => (
                                <span 
                                  key={permission}
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                    hasPermission(user, permission) ? 
                                    'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-400 line-through'
                                  }`}
                                >
                                  {permission.replace(/_/g, ' ')}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Administration */}
                          <div>
                            <h5 className="text-xs font-medium text-gray-700 mb-1">Administration</h5>
                            <div className="flex flex-wrap gap-2">
                              {['manage_users', 'configure_system', 'view_audit_logs'].map(permission => (
                                <span 
                                  key={permission}
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                    hasPermission(user, permission) ? 
                                    'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-400 line-through'
                                  }`}
                                >
                                  {permission.replace(/_/g, ' ')}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-lg font-medium text-gray-900 mb-1">No Users Found</h2>
          <p className="text-gray-500 mb-6">
            {searchTerm || roleFilter !== 'all' || statusFilter !== 'all' || departmentFilter !== 'all' ? 
              'No users match your current filters. Try adjusting your search criteria.' : 
              'There are no users in the system yet.'}
          </p>
          {!searchTerm && roleFilter === 'all' && statusFilter === 'all' && departmentFilter === 'all' && canManageUsers() && (
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="btn-primary"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Create First User
            </button>
          )}
        </div>
      )}
      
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
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    className="input"
                  >
                    {userRoles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-gray-500">
                    {userRoles.find(role => role.name === newUser.role)?.description}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <select
                    value={newUser.department}
                    onChange={(e) => setNewUser({...newUser, department: e.target.value})}
                    className="input"
                  >
                    {departments.map(department => (
                      <option key={department} value={department}>{department}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={newUser.status}
                    onChange={(e) => setNewUser({...newUser, status: e.target.value})}
                    className="input"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Key className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Password Information</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>A temporary password will be generated and sent to the user's email address.</p>
                      </div>
                    </div>
                  </div>
                </div>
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
                  disabled={!newUser.name || !newUser.email || !newUser.role || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Create User
                    </>
                  )}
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
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-gray-500">
                    {userRoles.find(role => role.name === selectedUser.role)?.description}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <select
                    value={selectedUser.department}
                    onChange={(e) => setSelectedUser({...selectedUser, department: e.target.value})}
                    className="input"
                  >
                    {departments.map(department => (
                      <option key={department} value={department}>{department}</option>
                    ))}
                  </select>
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
                    <option value="locked">Locked</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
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
                  disabled={!selectedUser.name || !selectedUser.email || !selectedUser.role || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Delete User Modal */}
      {showDeleteModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Delete User</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="bg-red-50 p-4 rounded-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">Confirm User Deletion</h3>
                      <div className="mt-2 text-sm text-red-700">
                        <p>Are you sure you want to delete the user <strong>{selectedUser.name}</strong>? This action cannot be undone.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedUser(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteUser}
                  disabled={isLoading}
                  className="btn-danger"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete User
                    </>
                  )}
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
                    setNewPassword('');
                    setShowPassword(false);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  Reset password for user: <strong>{selectedUser.name}</strong>
                </p>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input pr-10"
                      placeholder="Enter new password"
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
                
                <div className="mt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setNewPassword(generateRandomPassword())}
                    className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                  >
                    Generate Random Password
                  </button>
                  <span className="text-xs text-gray-500">
                    {newPassword ? `Strength: ${newPassword.length >= 12 ? 'Strong' : newPassword.length >= 8 ? 'Medium' : 'Weak'}` : ''}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowResetPasswordModal(false);
                    setSelectedUser(null);
                    setNewPassword('');
                    setShowPassword(false);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleResetPassword}
                  disabled={!newPassword || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Resetting...
                    </>
                  ) : (
                    <>
                      <Key className="w-4 h-4 mr-2" />
                      Reset Password
                    </>
                  )}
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
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">User Permissions</h2>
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
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-900">{selectedUser.name}</h3>
                    <p className="text-sm text-gray-600">{selectedUser.email}</p>
                  </div>
                  <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(selectedUser.role)}`}>
                    {selectedUser.role}
                  </span>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-md mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Shield className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Role Information</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>{userRoles.find(role => role.name === selectedUser.role)?.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* Shipment Management */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Shipment Management</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {['create_shipment', 'edit_shipment', 'delete_shipment', 'view_shipment'].map(permission => (
                          <div key={permission} className="flex items-center">
                            {hasPermission(selectedUser, permission) ? (
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mr-2" />
                            )}
                            <span className="text-sm text-gray-900 capitalize">{permission.replace(/_/g, ' ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Document Management */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Document Management</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {['manage_documents', 'validate_documents', 'view_documents', 'upload_documents'].map(permission => (
                          <div key={permission} className="flex items-center">
                            {hasPermission(selectedUser, permission) ? (
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mr-2" />
                            )}
                            <span className="text-sm text-gray-900 capitalize">{permission.replace(/_/g, ' ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Exception & Customs Management */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Exception Management</h4>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="space-y-3">
                          {['manage_exceptions', 'resolve_exceptions'].map(permission => (
                            <div key={permission} className="flex items-center">
                              {hasPermission(selectedUser, permission) ? (
                                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                              ) : (
                                <X className="w-5 h-5 text-red-500 mr-2" />
                              )}
                              <span className="text-sm text-gray-900 capitalize">{permission.replace(/_/g, ' ')}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Customs Management</h4>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="space-y-3">
                          {['manage_customs', 'file_customs'].map(permission => (
                            <div key={permission} className="flex items-center">
                              {hasPermission(selectedUser, permission) ? (
                                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                              ) : (
                                <X className="w-5 h-5 text-red-500 mr-2" />
                              )}
                              <span className="text-sm text-gray-900 capitalize">{permission.replace(/_/g, ' ')}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Analytics & Reporting */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Analytics & Reporting</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {['track_shipments', 'view_analytics', 'create_reports', 'schedule_reports', 'customize_dashboard'].map(permission => (
                          <div key={permission} className="flex items-center">
                            {hasPermission(selectedUser, permission) ? (
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mr-2" />
                            )}
                            <span className="text-sm text-gray-900 capitalize">{permission.replace(/_/g, ' ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Administration */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Administration</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {['manage_users', 'configure_system', 'view_audit_logs'].map(permission => (
                          <div key={permission} className="flex items-center">
                            {hasPermission(selectedUser, permission) ? (
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            ) : (
                              <X className="w-5 h-5 text-red-500 mr-2" />
                            )}
                            <span className="text-sm text-gray-900 capitalize">{permission.replace(/_/g, ' ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowPermissionsModal(false);
                    setSelectedUser(null);
                  }}
                  className="btn-primary"
                >
                  Close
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