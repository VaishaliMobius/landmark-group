import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  UserPlus, 
  UserMinus, 
  Shield, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  CheckCircle, 
  X, 
  Save, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  Phone, 
  Building, 
  Clock, 
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Settings,
  Loader2,
  Plus
} from 'lucide-react';

function UserManagement() {
  // User roles and permissions
  const roles = [
    {
      id: 'admin',
      name: 'Administrator',
      description: 'Full system access with all permissions',
      permissions: [
        'manage_users', 'create_shipment', 'edit_shipment', 'delete_shipment',
        'manage_documents', 'manage_exceptions', 'manage_customs',
        'view_analytics', 'configure_system', 'manage_suppliers'
      ]
    },
    {
      id: 'logistics_manager',
      name: 'Logistics Manager',
      description: 'Manages logistics operations and team members',
      permissions: [
        'create_shipment', 'edit_shipment', 'manage_documents', 
        'manage_exceptions', 'manage_customs', 'view_analytics', 
        'manage_suppliers'
      ]
    },
    {
      id: 'logistics_coordinator',
      name: 'Logistics Coordinator',
      description: 'Handles day-to-day shipment operations',
      permissions: [
        'create_shipment', 'edit_shipment', 'manage_documents', 
        'manage_exceptions', 'view_analytics'
      ]
    },
    {
      id: 'customs_specialist',
      name: 'Customs Specialist',
      description: 'Focuses on customs compliance and documentation',
      permissions: [
        'view_shipment', 'manage_documents', 'manage_customs', 
        'view_analytics'
      ]
    },
    {
      id: 'finance_user',
      name: 'Finance User',
      description: 'Access to financial aspects of shipments',
      permissions: [
        'view_shipment', 'view_documents', 'view_analytics'
      ]
    },
    {
      id: 'supplier_user',
      name: 'Supplier User',
      description: 'External supplier with limited access',
      permissions: [
        'view_own_shipments', 'upload_documents'
      ]
    },
    {
      id: 'read_only',
      name: 'Read Only User',
      description: 'View-only access to shipment data',
      permissions: [
        'view_shipment', 'view_documents', 'view_analytics'
      ]
    }
  ];

  // Mock users data
  const [users, setUsers] = useState([
    {
      id: 'user-1',
      name: 'John Anderson',
      email: 'john.anderson@landmark.com',
      role: 'admin',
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
      name: 'Lisa Wang',
      email: 'lisa.wang@landmark.com',
      role: 'customs_specialist',
      department: 'Compliance',
      status: 'active',
      lastLogin: '2024-06-08T09:00:00Z',
      createdAt: '2023-04-05T14:30:00Z'
    },
    {
      id: 'user-5',
      name: 'David Wilson',
      email: 'david.wilson@landmark.com',
      role: 'finance_user',
      department: 'Finance',
      status: 'active',
      lastLogin: '2024-06-07T16:20:00Z',
      createdAt: '2023-05-12T08:45:00Z'
    },
    {
      id: 'user-6',
      name: 'Jennifer Martinez',
      email: 'jennifer.martinez@landmark.com',
      role: 'logistics_coordinator',
      department: 'Logistics',
      status: 'inactive',
      lastLogin: '2024-05-20T11:30:00Z',
      createdAt: '2023-06-18T13:15:00Z'
    },
    {
      id: 'user-7',
      name: 'Robert Johnson',
      email: 'robert.johnson@techsupply.com',
      role: 'supplier_user',
      department: 'External',
      status: 'active',
      lastLogin: '2024-06-09T09:45:00Z',
      createdAt: '2023-07-22T10:10:00Z'
    },
    {
      id: 'user-8',
      name: 'Emily Davis',
      email: 'emily.davis@landmark.com',
      role: 'read_only',
      department: 'Management',
      status: 'active',
      lastLogin: '2024-06-10T13:20:00Z',
      createdAt: '2023-08-15T09:00:00Z'
    }
  ]);

  // State for UI
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [expandedUsers, setExpandedUsers] = useState({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    department: '',
    status: 'active'
  });
  
  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);
  
  // Form errors
  const [formErrors, setFormErrors] = useState({});
  
  // Filter users when search term or filters change
  useEffect(() => {
    let filtered = [...users];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply department filter
    if (departmentFilter !== 'all') {
      filtered = filtered.filter(user => user.department === departmentFilter);
    }
    
    // Apply role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }
    
    setFilteredUsers(filtered);
  }, [users, searchTerm, departmentFilter, roleFilter, statusFilter]);
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Toggle user expansion
  const toggleUserExpansion = (userId) => {
    setExpandedUsers(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };
  
  // Handle input change for new user form
  const handleInputChange = (field, value) => {
    setNewUser(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when field is edited
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };
  
  // Validate form
  const validateForm = () => {
    const errors = {};
    
    if (!newUser.name) errors.name = 'Name is required';
    if (!newUser.email) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(newUser.email)) errors.email = 'Email is invalid';
    
    if (!newUser.password) errors.password = 'Password is required';
    else if (newUser.password.length < 8) errors.password = 'Password must be at least 8 characters';
    
    if (!newUser.confirmPassword) errors.confirmPassword = 'Please confirm password';
    else if (newUser.password !== newUser.confirmPassword) errors.confirmPassword = 'Passwords do not match';
    
    if (!newUser.role) errors.role = 'Role is required';
    if (!newUser.department) errors.department = 'Department is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  // Create new user
  const handleCreateUser = () => {
    if (!validateForm()) return;
    
    // Create new user
    const newUserObj = {
      id: `user-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      department: newUser.department,
      status: newUser.status,
      lastLogin: null,
      createdAt: new Date().toISOString()
    };
    
    setUsers([newUserObj, ...users]);
    setShowCreateModal(false);
    
    // Reset form
    setNewUser({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: '',
      department: '',
      status: 'active'
    });
  };
  
  // Edit user
  const handleEditUser = () => {
    if (!selectedUser) return;
    
    // Update user
    const updatedUsers = users.map(user => {
      if (user.id === selectedUser.id) {
        return selectedUser;
      }
      return user;
    });
    
    setUsers(updatedUsers);
    setShowEditModal(false);
    setSelectedUser(null);
  };
  
  // Delete user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };
  
  // Change user status
  const handleChangeStatus = (userId, status) => {
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        return {
          ...user,
          status
        };
      }
      return user;
    });
    
    setUsers(updatedUsers);
  };
  
  // Save role changes
  const handleSaveRole = () => {
    if (!selectedUser || !selectedRole) return;
    
    // Update user role
    const updatedUsers = users.map(user => {
      if (user.id === selectedUser.id) {
        return {
          ...user,
          role: selectedRole
        };
      }
      return user;
    });
    
    setUsers(updatedUsers);
    setShowRoleModal(false);
    setSelectedUser(null);
    setSelectedRole(null);
  };
  
  // Get unique departments
  const departments = [...new Set(users.map(user => user.department))];
  
  // Get role name by ID
  const getRoleName = (roleId) => {
    const role = roles.find(r => r.id === roleId);
    return role ? role.name : roleId;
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
  const getRoleBadgeColor = (roleId) => {
    switch (roleId) {
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'logistics_manager':
        return 'bg-blue-100 text-blue-800';
      case 'logistics_coordinator':
        return 'bg-green-100 text-green-800';
      case 'customs_specialist':
        return 'bg-yellow-100 text-yellow-800';
      case 'finance_user':
        return 'bg-pink-100 text-pink-800';
      case 'supplier_user':
        return 'bg-orange-100 text-orange-800';
      case 'read_only':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
                placeholder="Search users..."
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
              {roles.map(role => (
                <option key={role.id} value={role.id}>{role.name}</option>
              ))}
            </select>
            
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
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary"
            >
              <Filter className="w-4 h-4 mr-2" />
              {showFilters ? 'Hide Filters' : 'More Filters'}
            </button>
          </div>
        </div>
        
        {/* Advanced Filters */}
        {showFilters && (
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
                  Last Login
                </label>
                <select className="input">
                  <option value="all">Any time</option>
                  <option value="today">Today</option>
                  <option value="week">This week</option>
                  <option value="month">This month</option>
                  <option value="never">Never logged in</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Created Date
                </label>
                <div className="flex space-x-2">
                  <input
                    type="date"
                    className="input w-full"
                    placeholder="From"
                  />
                  <input
                    type="date"
                    className="input w-full"
                    placeholder="To"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Permission
                </label>
                <select className="input">
                  <option value="all">Any permission</option>
                  <option value="manage_users">Manage Users</option>
                  <option value="create_shipment">Create Shipment</option>
                  <option value="manage_documents">Manage Documents</option>
                  <option value="manage_customs">Manage Customs</option>
                  <option value="view_analytics">View Analytics</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setRoleFilter('all');
                  setDepartmentFilter('all');
                  setStatusFilter('all');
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
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {getRoleName(user.role)}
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
                        <Building className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Department: {user.department}</span>
                      </div>
                      {user.lastLogin && (
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1 text-gray-400" />
                          <span>Last login: {new Date(user.lastLogin).toLocaleDateString()}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Created: {new Date(user.createdAt).toLocaleDateString()}</span>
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
                            <Building className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-xs text-gray-500">Department</p>
                              <p className="text-sm font-medium text-gray-900">{user.department}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Shield className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-xs text-gray-500">Role</p>
                              <p className="text-sm font-medium text-gray-900">{getRoleName(user.role)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* User Activity */}
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">User Activity</h4>
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Last Login:</span>
                              <span className="text-sm font-medium text-gray-900">
                                {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Account Created:</span>
                              <span className="text-sm font-medium text-gray-900">
                                {new Date(user.createdAt).toLocaleString()}
                              </span>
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
                    </div>
                    
                    {/* Permissions */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Permissions</h4>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="space-y-2">
                          {roles.find(r => r.id === user.role)?.permissions.map((permission, index) => (
                            <div key={index} className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              <span className="text-sm text-gray-700 capitalize">
                                {permission.replace(/_/g, ' ')}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedUser(user);
                              setSelectedRole(user.role);
                              setShowRoleModal(true);
                            }}
                            className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Change Role
                          </button>
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="mt-4 flex space-x-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUser(user);
                            setShowEditModal(true);
                          }}
                          className="btn-secondary text-sm"
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit User
                        </button>
                        <button
                          type="button"
                          onClick={() => handleChangeStatus(user.id, user.status === 'active' ? 'inactive' : 'active')}
                          className={`btn-secondary text-sm ${
                            user.status === 'active' ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'
                          }`}
                        >
                          {user.status === 'active' ? (
                            <>
                              <X className="w-4 h-4 mr-1" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Activate
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(user.id)}
                          className="btn-danger text-sm"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </button>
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
              {searchTerm || roleFilter !== 'all' || departmentFilter !== 'all' || statusFilter !== 'all' ? 
                'No users match your current filters. Try adjusting your search criteria.' : 
                'There are no users in the system yet. Add a user to get started.'}
            </p>
            {!searchTerm && roleFilter === 'all' && departmentFilter === 'all' && statusFilter === 'all' && (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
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
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Add New User</h2>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={newUser.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`input ${formErrors.name ? 'border-red-300' : ''}`}
                      placeholder="Enter full name"
                    />
                    {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={newUser.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`input ${formErrors.email ? 'border-red-300' : ''}`}
                      placeholder="Enter email address"
                    />
                    {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={newUser.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className={`input pr-10 ${formErrors.password ? 'border-red-300' : ''}`}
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
                    {formErrors.password && <p className="mt-1 text-sm text-red-600">{formErrors.password}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      value={newUser.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className={`input ${formErrors.confirmPassword ? 'border-red-300' : ''}`}
                      placeholder="Confirm password"
                    />
                    {formErrors.confirmPassword && <p className="mt-1 text-sm text-red-600">{formErrors.confirmPassword}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <select
                      value={newUser.role}
                      onChange={(e) => handleInputChange('role', e.target.value)}
                      className={`input ${formErrors.role ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select a role...</option>
                      {roles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                    {formErrors.role && <p className="mt-1 text-sm text-red-600">{formErrors.role}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department
                    </label>
                    <select
                      value={newUser.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className={`input ${formErrors.department ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select a department...</option>
                      <option value="IT">IT</option>
                      <option value="Logistics">Logistics</option>
                      <option value="Finance">Finance</option>
                      <option value="Compliance">Compliance</option>
                      <option value="Management">Management</option>
                      <option value="External">External</option>
                    </select>
                    {formErrors.department && <p className="mt-1 text-sm text-red-600">{formErrors.department}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={newUser.status}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="input"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                
                {newUser.role && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Shield className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Role: {getRoleName(newUser.role)}</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <p>{roles.find(r => r.id === newUser.role)?.description}</p>
                        </div>
                        <div className="mt-2">
                          <h4 className="text-xs font-medium text-blue-800 mb-1">Permissions:</h4>
                          <ul className="space-y-1">
                            {roles.find(r => r.id === newUser.role)?.permissions.map((permission, index) => (
                              <li key={index} className="text-xs text-blue-700 flex items-center">
                                <CheckCircle className="w-3 h-3 mr-1 text-blue-500" />
                                <span className="capitalize">{permission.replace(/_/g, ' ')}</span>
                              </li>
                            ))}
                          </ul>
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
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={selectedUser.name}
                      onChange={(e) => setSelectedUser({...selectedUser, name: e.target.value})}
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
                      value={selectedUser.email}
                      onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                      className="input"
                      placeholder="Enter email address"
                    />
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
                      <option value="">Select a department...</option>
                      <option value="IT">IT</option>
                      <option value="Logistics">Logistics</option>
                      <option value="Finance">Finance</option>
                      <option value="Compliance">Compliance</option>
                      <option value="Management">Management</option>
                      <option value="External">External</option>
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
                    </select>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-900">Role: {getRoleName(selectedUser.role)}</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setShowEditModal(false);
                        setSelectedRole(selectedUser.role);
                        setShowRoleModal(true);
                      }}
                      className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Change Role
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {roles.find(r => r.id === selectedUser.role)?.description}
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Lock className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Reset Password</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>To reset the user's password, use the button below. The user will receive an email with instructions.</p>
                      </div>
                      <div className="mt-2">
                        <button
                          type="button"
                          className="text-sm font-medium text-yellow-800 hover:text-yellow-900"
                        >
                          Send Password Reset Email
                        </button>
                      </div>
                    </div>
                  </div>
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
      
      {/* Change Role Modal */}
      {showRoleModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Change User Role</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowRoleModal(false);
                    setSelectedUser(null);
                    setSelectedRole(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600">
                  Changing the role for <span className="font-medium">{selectedUser.name}</span> will update their permissions and access levels.
                </p>
              </div>
              
              <div className="space-y-4">
                {roles.map((role) => (
                  <div 
                    key={role.id}
                    className={`p-4 rounded-lg border ${
                      selectedRole === role.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                    } cursor-pointer transition-colors`}
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <div className="flex items-center">
                      <div className={`h-5 w-5 rounded-full border ${
                        selectedRole === role.id ? 'border-primary-500' : 'border-gray-300'
                      } flex items-center justify-center`}>
                        {selectedRole === role.id && (
                          <div className="h-3 w-3 rounded-full bg-primary-500"></div>
                        )}
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-gray-900">{role.name}</h3>
                        <p className="text-sm text-gray-600">{role.description}</p>
                      </div>
                    </div>
                    
                    {selectedRole === role.id && (
                      <div className="mt-3 ml-8">
                        <h4 className="text-xs font-medium text-gray-700 mb-1">Permissions:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                          {role.permissions.map((permission, index) => (
                            <div key={index} className="flex items-center">
                              <CheckCircle className="w-3 h-3 text-primary-500 mr-1" />
                              <span className="text-xs text-gray-600 capitalize">{permission.replace(/_/g, ' ')}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowRoleModal(false);
                    setSelectedUser(null);
                    setSelectedRole(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveRole}
                  disabled={!selectedRole}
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