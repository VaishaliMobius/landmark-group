import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  UserPlus, 
  UserMinus, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  Lock, 
  Mail, 
  Phone, 
  Shield, 
  CheckCircle, 
  X, 
  Eye, 
  EyeOff, 
  Save,
  Loader2,
  RefreshCw,
  Settings,
  ChevronDown,
  ChevronUp,
  Plus,
  Building,
  Key,
  AlertCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function UserManagement() {
  const navigate = useNavigate();
  
  const [users, setUsers] = useState([
    {
      id: 'user-1',
      name: 'John Anderson',
      email: 'john.anderson@landmark.com',
      role: 'Administrator',
      department: 'IT',
      status: 'active',
      lastLogin: '2024-06-10T08:30:00Z',
      permissions: {
        dashboard: 'full',
        shipments: 'full',
        documents: 'full',
        exceptions: 'full',
        reports: 'full',
        settings: 'full'
      }
    },
    {
      id: 'user-2',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@landmark.com',
      role: 'Logistics Manager',
      department: 'Operations',
      status: 'active',
      lastLogin: '2024-06-10T09:15:00Z',
      permissions: {
        dashboard: 'full',
        shipments: 'full',
        documents: 'full',
        exceptions: 'full',
        reports: 'view',
        settings: 'none'
      }
    },
    {
      id: 'user-3',
      name: 'Mike Chen',
      email: 'mike.chen@landmark.com',
      role: 'Logistics Coordinator',
      department: 'Operations',
      status: 'active',
      lastLogin: '2024-06-09T14:20:00Z',
      permissions: {
        dashboard: 'view',
        shipments: 'edit',
        documents: 'edit',
        exceptions: 'edit',
        reports: 'view',
        settings: 'none'
      }
    },
    {
      id: 'user-4',
      name: 'Lisa Wang',
      email: 'lisa.wang@landmark.com',
      role: 'Compliance Officer',
      department: 'Legal',
      status: 'active',
      lastLogin: '2024-06-08T11:45:00Z',
      permissions: {
        dashboard: 'view',
        shipments: 'view',
        documents: 'edit',
        exceptions: 'edit',
        reports: 'view',
        settings: 'none'
      }
    },
    {
      id: 'user-5',
      name: 'David Smith',
      email: 'david.smith@landmark.com',
      role: 'Finance Manager',
      department: 'Finance',
      status: 'inactive',
      lastLogin: '2024-05-28T10:30:00Z',
      permissions: {
        dashboard: 'view',
        shipments: 'view',
        documents: 'view',
        exceptions: 'none',
        reports: 'view',
        settings: 'none'
      }
    }
  ]);
  
  const [roles, setRoles] = useState([
    {
      id: 'role-1',
      name: 'Administrator',
      description: 'Full access to all system features',
      permissions: {
        dashboard: 'full',
        shipments: 'full',
        documents: 'full',
        exceptions: 'full',
        reports: 'full',
        settings: 'full'
      },
      userCount: 1
    },
    {
      id: 'role-2',
      name: 'Logistics Manager',
      description: 'Manage shipments, documents, and exceptions',
      permissions: {
        dashboard: 'full',
        shipments: 'full',
        documents: 'full',
        exceptions: 'full',
        reports: 'view',
        settings: 'none'
      },
      userCount: 1
    },
    {
      id: 'role-3',
      name: 'Logistics Coordinator',
      description: 'Create and edit shipments and documents',
      permissions: {
        dashboard: 'view',
        shipments: 'edit',
        documents: 'edit',
        exceptions: 'edit',
        reports: 'view',
        settings: 'none'
      },
      userCount: 1
    },
    {
      id: 'role-4',
      name: 'Compliance Officer',
      description: 'Manage compliance and documentation',
      permissions: {
        dashboard: 'view',
        shipments: 'view',
        documents: 'edit',
        exceptions: 'edit',
        reports: 'view',
        settings: 'none'
      },
      userCount: 1
    },
    {
      id: 'role-5',
      name: 'Finance User',
      description: 'View shipments and financial reports',
      permissions: {
        dashboard: 'view',
        shipments: 'view',
        documents: 'view',
        exceptions: 'none',
        reports: 'view',
        settings: 'none'
      },
      userCount: 1
    }
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState('users');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [showAddRoleModal, setShowAddRoleModal] = useState(false);
  const [showEditRoleModal, setShowEditRoleModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedUsers, setExpandedUsers] = useState({});
  
  // New user form
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    department: '',
    status: 'active'
  });
  
  // New role form
  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: {
      dashboard: 'view',
      shipments: 'view',
      documents: 'view',
      exceptions: 'view',
      reports: 'view',
      settings: 'none'
    }
  });
  
  // Filter users based on search and filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesDepartment = departmentFilter === 'all' || user.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesRole && matchesDepartment;
  });
  
  // Get unique departments
  const departments = [...new Set(users.map(user => user.department))];
  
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
  
  // Add new user
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email || !newUser.password || !newUser.role) return;
    
    // Create new user
    const newUserObj = {
      id: `user-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      department: newUser.department,
      status: newUser.status,
      lastLogin: null,
      permissions: roles.find(role => role.name === newUser.role)?.permissions || {
        dashboard: 'view',
        shipments: 'view',
        documents: 'view',
        exceptions: 'view',
        reports: 'view',
        settings: 'none'
      }
    };
    
    setUsers([...users, newUserObj]);
    
    // Reset form and close modal
    setNewUser({
      name: '',
      email: '',
      password: '',
      role: '',
      department: '',
      status: 'active'
    });
    setShowAddUserModal(false);
  };
  
  // Update user
  const handleUpdateUser = () => {
    if (!selectedUser) return;
    
    // Update user
    const updatedUsers = users.map(user => {
      if (user.id === selectedUser.id) {
        return {
          ...selectedUser,
          permissions: roles.find(role => role.name === selectedUser.role)?.permissions || selectedUser.permissions
        };
      }
      return user;
    });
    
    setUsers(updatedUsers);
    setSelectedUser(null);
    setShowEditUserModal(false);
  };
  
  // Delete user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };
  
  // Add new role
  const handleAddRole = () => {
    if (!newRole.name) return;
    
    // Create new role
    const newRoleObj = {
      id: `role-${Date.now()}`,
      name: newRole.name,
      description: newRole.description,
      permissions: newRole.permissions,
      userCount: 0
    };
    
    setRoles([...roles, newRoleObj]);
    
    // Reset form and close modal
    setNewRole({
      name: '',
      description: '',
      permissions: {
        dashboard: 'view',
        shipments: 'view',
        documents: 'view',
        exceptions: 'view',
        reports: 'view',
        settings: 'none'
      }
    });
    setShowAddRoleModal(false);
  };
  
  // Update role
  const handleUpdateRole = () => {
    if (!selectedRole) return;
    
    // Update role
    const updatedRoles = roles.map(role => {
      if (role.id === selectedRole.id) {
        return selectedRole;
      }
      return role;
    });
    
    // Update users with this role
    const updatedUsers = users.map(user => {
      if (user.role === selectedRole.name) {
        return {
          ...user,
          permissions: selectedRole.permissions
        };
      }
      return user;
    });
    
    setRoles(updatedRoles);
    setUsers(updatedUsers);
    setSelectedRole(null);
    setShowEditRoleModal(false);
  };
  
  // Delete role
  const handleDeleteRole = (roleId) => {
    const role = roles.find(r => r.id === roleId);
    if (!role) return;
    
    // Check if role is in use
    const usersWithRole = users.filter(user => user.role === role.name);
    if (usersWithRole.length > 0) {
      alert(`Cannot delete role "${role.name}" because it is assigned to ${usersWithRole.length} user(s).`);
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this role?')) {
      setRoles(roles.filter(role => role.id !== roleId));
    }
  };
  
  // Update role permission
  const handleUpdateRolePermission = (module, value) => {
    if (!selectedRole) return;
    
    setSelectedRole({
      ...selectedRole,
      permissions: {
        ...selectedRole.permissions,
        [module]: value
      }
    });
  };
  
  // Get permission badge color
  const getPermissionBadgeColor = (permission) => {
    switch (permission) {
      case 'full':
        return 'bg-green-100 text-green-800';
      case 'edit':
        return 'bg-blue-100 text-blue-800';
      case 'view':
        return 'bg-yellow-100 text-yellow-800';
      case 'none':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get permission icon
  const getPermissionIcon = (permission) => {
    switch (permission) {
      case 'full':
        return <CheckCircle className="w-3 h-3 mr-1" />;
      case 'edit':
        return <Edit className="w-3 h-3 mr-1" />;
      case 'view':
        return <Eye className="w-3 h-3 mr-1" />;
      case 'none':
        return <X className="w-3 h-3 mr-1" />;
      default:
        return null;
    }
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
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
          {activeTab === 'users' ? (
            <button
              type="button"
              onClick={() => setShowAddUserModal(true)}
              className="btn-primary"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddRoleModal(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Role
            </button>
          )}
        </div>
      </div>
      
      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('users')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'users'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Users className="w-5 h-5 inline mr-2" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'roles'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Shield className="w-5 h-5 inline mr-2" />
            Roles & Permissions
          </button>
        </nav>
      </div>
      
      {/* Users Tab */}
      {activeTab === 'users' && (
        <>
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
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Roles</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.name}>{role.name}</option>
                  ))}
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
                      Permission Level
                    </label>
                    <select className="input">
                      <option value="all">All Levels</option>
                      <option value="full">Full Access</option>
                      <option value="edit">Edit Access</option>
                      <option value="view">View Access</option>
                      <option value="none">No Access</option>
                    </select>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                      setRoleFilter('all');
                      setDepartmentFilter('all');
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
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-500" />
                        </div>
                        <div className="ml-4">
                          <div className="flex items-center">
                            <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
                            <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(user.status)}`}>
                              {user.status === 'active' ? (
                                <CheckCircle className="w-3 h-3 mr-1" />
                              ) : (
                                <X className="w-3 h-3 mr-1" />
                              )}
                              {user.status === 'active' ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                      
                      <div className="mt-2 ml-14 flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Shield className="w-4 h-4 mr-1 text-gray-400" />
                          <span>Role: {user.role}</span>
                        </div>
                        <div className="flex items-center">
                          <Building className="w-4 h-4 mr-1 text-gray-400" />
                          <span>Department: {user.department}</span>
                        </div>
                        {user.lastLogin && (
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1 text-gray-400" />
                            <span>Last login: {new Date(user.lastLogin).toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="flex space-x-2 mr-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedUser(user);
                            setShowEditUserModal(true);
                          }}
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteUser(user.id);
                          }}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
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
                                <p className="text-sm font-medium text-gray-900">{user.role}</p>
                              </div>
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-5 h-5 text-gray-400 mr-3" />
                              <div>
                                <p className="text-xs text-gray-500">Last Login</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Permissions */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Permissions</h4>
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <div className="space-y-3">
                            {Object.entries(user.permissions).map(([module, permission]) => (
                              <div key={module} className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 capitalize">{module}</span>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPermissionBadgeColor(permission)}`}>
                                  {getPermissionIcon(permission)}
                                  <span className="capitalize">{permission}</span>
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mt-4 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowEditUserModal(true);
                            }}
                            className="btn-primary text-sm"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit User
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
          
          {filteredUsers.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-lg font-medium text-gray-900 mb-1">No Users Found</h2>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter !== 'all' || roleFilter !== 'all' || departmentFilter !== 'all' ? 
                  'No users match your current filters. Try adjusting your search criteria.' : 
                  'There are no users in the system yet. Add a user to get started.'}
              </p>
              {!searchTerm && statusFilter === 'all' && roleFilter === 'all' && departmentFilter === 'all' && (
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(true)}
                  className="btn-primary"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add First User
                </button>
              )}
            </div>
          )}
        </>
      )}
      
      {/* Roles Tab */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          {roles.map((role) => (
            <div 
              key={role.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{role.name}</h3>
                    <p className="text-sm text-gray-600">{role.description}</p>
                  </div>
                  
                  <div className="flex items-center">
                    <span className="text-sm text-gray-500 mr-4">{role.userCount} user{role.userCount !== 1 ? 's' : ''}</span>
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRole(role);
                          setShowEditRoleModal(true);
                        }}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRole(role.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Permissions</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(role.permissions).map(([module, permission]) => (
                    <div key={module} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 capitalize">{module}</span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPermissionBadgeColor(permission)}`}>
                          {getPermissionIcon(permission)}
                          <span className="capitalize">{permission}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          
          {roles.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-lg font-medium text-gray-900 mb-1">No Roles Found</h2>
              <p className="text-gray-500 mb-6">
                There are no roles in the system yet. Add a role to get started.
              </p>
              <button
                type="button"
                onClick={() => setShowAddRoleModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add First Role
              </button>
            </div>
          )}
        </div>
      )}
      
      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Add New User</h2>
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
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
                    Role
                  </label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    className="input"
                  >
                    <option value="">Select a role...</option>
                    {roles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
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
                    <option value="">Select a department...</option>
                    {departments.map(department => (
                      <option key={department} value={department}>{department}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <input
                        id="active-status"
                        type="radio"
                        checked={newUser.status === 'active'}
                        onChange={() => setNewUser({...newUser, status: 'active'})}
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                      />
                      <label htmlFor="active-status" className="ml-2 block text-sm text-gray-900">
                        Active
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="inactive-status"
                        type="radio"
                        checked={newUser.status === 'inactive'}
                        onChange={() => setNewUser({...newUser, status: 'inactive'})}
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                      />
                      <label htmlFor="inactive-status" className="ml-2 block text-sm text-gray-900">
                        Inactive
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddUser}
                  disabled={!newUser.name || !newUser.email || !newUser.password || !newUser.role}
                  className="btn-primary"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add User
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Edit User Modal */}
      {showEditUserModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Edit User</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditUserModal(false);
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
                    {roles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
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
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <input
                        id="edit-active-status"
                        type="radio"
                        checked={selectedUser.status === 'active'}
                        onChange={() => setSelectedUser({...selectedUser, status: 'active'})}
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                      />
                      <label htmlFor="edit-active-status" className="ml-2 block text-sm text-gray-900">
                        Active
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="edit-inactive-status"
                        type="radio"
                        checked={selectedUser.status === 'inactive'}
                        onChange={() => setSelectedUser({...selectedUser, status: 'inactive'})}
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                      />
                      <label htmlFor="edit-inactive-status" className="ml-2 block text-sm text-gray-900">
                        Inactive
                      </label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Permissions
                    </label>
                    <span className="text-xs text-gray-500">Inherited from role</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="space-y-3">
                      {Object.entries(selectedUser.permissions).map(([module, permission]) => (
                        <div key={module} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">{module}</span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPermissionBadgeColor(permission)}`}>
                            {getPermissionIcon(permission)}
                            <span className="capitalize">{permission}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditUserModal(false);
                    setSelectedUser(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUpdateUser}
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
      
      {/* Add Role Modal */}
      {showAddRoleModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Add New Role</h2>
                <button
                  type="button"
                  onClick={() => setShowAddRoleModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role Name
                  </label>
                  <input
                    type="text"
                    value={newRole.name}
                    onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                    className="input"
                    placeholder="Enter role name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={newRole.description}
                    onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                    className="input"
                    rows="3"
                    placeholder="Enter role description"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Permissions
                  </label>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-4">
                      {Object.entries(newRole.permissions).map(([module, permission]) => (
                        <div key={module} className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700 capitalize">{module}</span>
                          <select
                            value={permission}
                            onChange={(e) => setNewRole({
                              ...newRole,
                              permissions: {
                                ...newRole.permissions,
                                [module]: e.target.value
                              }
                            })}
                            className="input py-1 text-sm"
                          >
                            <option value="full">Full Access</option>
                            <option value="edit">Edit Access</option>
                            <option value="view">View Access</option>
                            <option value="none">No Access</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddRoleModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddRole}
                  disabled={!newRole.name}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Role
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Edit Role Modal */}
      {showEditRoleModal && selectedRole && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Edit Role</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditRoleModal(false);
                    setSelectedRole(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role Name
                  </label>
                  <input
                    type="text"
                    value={selectedRole.name}
                    onChange={(e) => setSelectedRole({...selectedRole, name: e.target.value})}
                    className="input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={selectedRole.description}
                    onChange={(e) => setSelectedRole({...selectedRole, description: e.target.value})}
                    className="input"
                    rows="3"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Permissions
                  </label>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-4">
                      {Object.entries(selectedRole.permissions).map(([module, permission]) => (
                        <div key={module} className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700 capitalize">{module}</span>
                          <select
                            value={permission}
                            onChange={(e) => handleUpdateRolePermission(module, e.target.value)}
                            className="input py-1 text-sm"
                          >
                            <option value="full">Full Access</option>
                            <option value="edit">Edit Access</option>
                            <option value="view">View Access</option>
                            <option value="none">No Access</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Permission Update Warning</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>Changing permissions for this role will affect all users assigned to this role.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditRoleModal(false);
                    setSelectedRole(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUpdateRole}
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