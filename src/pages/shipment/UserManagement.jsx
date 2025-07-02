import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  X, 
  Shield, 
  Eye, 
  EyeOff, 
  Lock, 
  User, 
  Mail, 
  Phone, 
  Building, 
  Clock, 
  Save,
  Loader2,
  RefreshCw,
  AlertCircle,
  FileText,
  Download
} from 'lucide-react';

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showPasswordField, setShowPasswordField] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showAuditLog, setShowAuditLog] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);
  
  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'User',
    department: '',
    phone: '',
    status: 'active',
    permissions: {
      createShipment: false,
      viewShipment: true,
      editShipment: false,
      deleteShipment: false,
      manageUsers: false,
      manageVendors: false,
      viewReports: true,
      exportData: false
    }
  });
  
  // Form errors
  const [formErrors, setFormErrors] = useState({});
  
  // Load mock users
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
          phone: '+1 (555) 123-4567',
          status: 'active',
          lastLogin: '2024-06-10T08:30:00Z',
          createdAt: '2023-01-15T10:00:00Z',
          permissions: {
            createShipment: true,
            viewShipment: true,
            editShipment: true,
            deleteShipment: true,
            manageUsers: true,
            manageVendors: true,
            viewReports: true,
            exportData: true
          }
        },
        {
          id: 'user-2',
          name: 'Sarah Wilson',
          email: 'sarah.wilson@landmark.com',
          role: 'Procurement Manager',
          department: 'Procurement',
          phone: '+1 (555) 987-6543',
          status: 'active',
          lastLogin: '2024-06-12T14:45:00Z',
          createdAt: '2023-02-20T09:15:00Z',
          permissions: {
            createShipment: true,
            viewShipment: true,
            editShipment: true,
            deleteShipment: false,
            manageUsers: false,
            manageVendors: true,
            viewReports: true,
            exportData: true
          }
        },
        {
          id: 'user-3',
          name: 'Mike Chen',
          email: 'mike.chen@landmark.com',
          role: 'Logistics Specialist',
          department: 'Operations',
          phone: '+1 (555) 456-7890',
          status: 'active',
          lastLogin: '2024-06-11T11:20:00Z',
          createdAt: '2023-03-10T14:30:00Z',
          permissions: {
            createShipment: true,
            viewShipment: true,
            editShipment: true,
            deleteShipment: false,
            manageUsers: false,
            manageVendors: false,
            viewReports: true,
            exportData: true
          }
        },
        {
          id: 'user-4',
          name: 'Jennifer Martinez',
          email: 'jennifer.martinez@landmark.com',
          role: 'Compliance Officer',
          department: 'Legal',
          phone: '+1 (555) 789-0123',
          status: 'active',
          lastLogin: '2024-06-09T16:15:00Z',
          createdAt: '2023-04-05T11:45:00Z',
          permissions: {
            createShipment: false,
            viewShipment: true,
            editShipment: false,
            deleteShipment: false,
            manageUsers: false,
            manageVendors: false,
            viewReports: true,
            exportData: true
          }
        },
        {
          id: 'user-5',
          name: 'David Smith',
          email: 'david.smith@landmark.com',
          role: 'Customs Specialist',
          department: 'Operations',
          phone: '+1 (555) 234-5678',
          status: 'inactive',
          lastLogin: '2024-05-20T09:10:00Z',
          createdAt: '2023-05-15T13:20:00Z',
          permissions: {
            createShipment: false,
            viewShipment: true,
            editShipment: false,
            deleteShipment: false,
            manageUsers: false,
            manageVendors: false,
            viewReports: true,
            exportData: false
          }
        }
      ];
      
      setUsers(mockUsers);
      setIsLoading(false);
      
      // Generate mock audit logs
      const mockAuditLogs = [
        {
          id: 'log-1',
          userId: 'user-1',
          userName: 'John Anderson',
          action: 'User Created',
          details: 'Created user account for Sarah Wilson',
          timestamp: '2023-02-20T09:10:00Z',
          ipAddress: '192.168.1.100'
        },
        {
          id: 'log-2',
          userId: 'user-1',
          userName: 'John Anderson',
          action: 'Permission Changed',
          details: 'Updated permissions for Mike Chen',
          timestamp: '2023-03-15T14:30:00Z',
          ipAddress: '192.168.1.100'
        },
        {
          id: 'log-3',
          userId: 'user-1',
          userName: 'John Anderson',
          action: 'User Created',
          details: 'Created user account for Jennifer Martinez',
          timestamp: '2023-04-05T11:40:00Z',
          ipAddress: '192.168.1.100'
        },
        {
          id: 'log-4',
          userId: 'user-1',
          userName: 'John Anderson',
          action: 'User Created',
          details: 'Created user account for David Smith',
          timestamp: '2023-05-15T13:15:00Z',
          ipAddress: '192.168.1.100'
        },
        {
          id: 'log-5',
          userId: 'user-1',
          userName: 'John Anderson',
          action: 'User Deactivated',
          details: 'Deactivated user account for David Smith',
          timestamp: '2024-05-18T10:30:00Z',
          ipAddress: '192.168.1.100'
        }
      ];
      
      setAuditLogs(mockAuditLogs);
    }, 1000);
  }, []);
  
  // Filter users based on search and filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });
  
  // Get unique roles
  const roles = [...new Set(users.map(user => user.role))];
  
  // Get unique departments
  const departments = [...new Set(users.map(user => user.department))];
  
  // Handle input change for new user form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };
  
  // Handle permission change
  const handlePermissionChange = (permission, checked) => {
    setNewUser(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: checked
      }
    }));
  };
  
  // Validate form
  const validateForm = () => {
    const errors = {};
    
    if (!newUser.name.trim()) errors.name = 'Name is required';
    if (!newUser.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(newUser.email)) errors.email = 'Email is invalid';
    
    if (!selectedUser && !newUser.password.trim()) errors.password = 'Password is required';
    else if (!selectedUser && newUser.password.length < 8) errors.password = 'Password must be at least 8 characters';
    
    if (!newUser.role) errors.role = 'Role is required';
    if (!newUser.department.trim()) errors.department = 'Department is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = () => {
    if (!validateForm()) return;
    
    if (selectedUser) {
      // Update existing user
      const updatedUsers = users.map(user => 
        user.id === selectedUser.id ? { ...user, ...newUser } : user
      );
      
      setUsers(updatedUsers);
      setSelectedUser(null);
      setShowEditModal(false);
    } else {
      // Create new user
      const newUserObj = {
        ...newUser,
        id: `user-${Date.now()}`,
        createdAt: new Date().toISOString(),
        lastLogin: null
      };
      
      setUsers([newUserObj, ...users]);
      setShowCreateModal(false);
    }
    
    // Reset form
    setNewUser({
      name: '',
      email: '',
      password: '',
      role: 'User',
      department: '',
      phone: '',
      status: 'active',
      permissions: {
        createShipment: false,
        viewShipment: true,
        editShipment: false,
        deleteShipment: false,
        manageUsers: false,
        manageVendors: false,
        viewReports: true,
        exportData: false
      }
    });
  };
  
  // Handle edit user
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setNewUser({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      department: user.department,
      phone: user.phone,
      status: user.status,
      permissions: { ...user.permissions }
    });
    setShowEditModal(true);
  };
  
  // Handle delete user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };
  
  // Handle status toggle
  const handleStatusToggle = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' } : user
    ));
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="mt-2 text-gray-600">Manage user accounts, permissions, and access controls</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => setShowAuditLog(!showAuditLog)}
            className="btn-secondary"
          >
            <FileText className="w-4 h-4 mr-2" />
            {showAuditLog ? 'Hide Audit Log' : 'View Audit Log'}
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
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
                placeholder="Search users by name, email, or department..."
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
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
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
                  Department
                </label>
                <select className="input">
                  <option value="all">All Departments</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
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
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setRoleFilter('all');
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
      
      {/* User Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
        {isLoading ? (
          <div className="p-8 text-center">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-8 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-lg font-medium text-gray-900 mb-1">No Users Found</h2>
            <p className="text-gray-500 mb-6">
              {searchTerm || roleFilter !== 'all' || statusFilter !== 'all' ? 
                'No users match your current filters. Try adjusting your search criteria.' : 
                'There are no users in the system yet.'}
            </p>
            {!searchTerm && roleFilter === 'all' && statusFilter === 'all' && (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add First User
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Login
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-500" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.role}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Edit User"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleStatusToggle(user.id)}
                          className={`${
                            user.status === 'active' ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'
                          }`}
                          title={user.status === 'active' ? 'Deactivate User' : 'Activate User'}
                        >
                          {user.status === 'active' ? (
                            <X className="w-5 h-5" />
                          ) : (
                            <CheckCircle className="w-5 h-5" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete User"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Audit Log */}
      {showAuditLog && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6"
        >
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">User Activity Audit Log</h2>
            <div className="flex space-x-2">
              <button
                type="button"
                className="btn-secondary text-sm"
              >
                <Download className="w-4 h-4 mr-1" />
                Export Log
              </button>
              <button
                type="button"
                onClick={() => setShowAuditLog(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Details
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    IP Address
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{log.userName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        log.action.includes('Created') ? 'bg-green-100 text-green-800' :
                        log.action.includes('Changed') ? 'bg-blue-100 text-blue-800' :
                        log.action.includes('Deactivated') ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.details}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
      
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
                <h2 className="text-xl font-semibold text-gray-900">Create New User</h2>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={newUser.name}
                    onChange={handleInputChange}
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
                    name="email"
                    value={newUser.email}
                    onChange={handleInputChange}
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
                      type={showPasswordField ? 'text' : 'password'}
                      name="password"
                      value={newUser.password}
                      onChange={handleInputChange}
                      className={`input pr-10 ${formErrors.password ? 'border-red-300' : ''}`}
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordField(!showPasswordField)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      {showPasswordField ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {formErrors.password && <p className="mt-1 text-sm text-red-600">{formErrors.password}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select
                    name="role"
                    value={newUser.role}
                    onChange={handleInputChange}
                    className={`input ${formErrors.role ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select a role</option>
                    <option value="Administrator">Administrator</option>
                    <option value="Procurement Manager">Procurement Manager</option>
                    <option value="Logistics Specialist">Logistics Specialist</option>
                    <option value="Compliance Officer">Compliance Officer</option>
                    <option value="Customs Specialist">Customs Specialist</option>
                    <option value="User">User</option>
                  </select>
                  {formErrors.role && <p className="mt-1 text-sm text-red-600">{formErrors.role}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={newUser.department}
                    onChange={handleInputChange}
                    className={`input ${formErrors.department ? 'border-red-300' : ''}`}
                    placeholder="Enter department"
                  />
                  {formErrors.department && <p className="mt-1 text-sm text-red-600">{formErrors.department}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={newUser.phone}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="Enter phone number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={newUser.status}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              {/* Permissions */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Permissions</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="createShipment"
                        type="checkbox"
                        checked={newUser.permissions.createShipment}
                        onChange={(e) => handlePermissionChange('createShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="createShipment" className="font-medium text-gray-700">Create Shipments</label>
                      <p className="text-gray-500">Can create new shipments in the system</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="viewShipment"
                        type="checkbox"
                        checked={newUser.permissions.viewShipment}
                        onChange={(e) => handlePermissionChange('viewShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="viewShipment" className="font-medium text-gray-700">View Shipments</label>
                      <p className="text-gray-500">Can view shipment details</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editShipment"
                        type="checkbox"
                        checked={newUser.permissions.editShipment}
                        onChange={(e) => handlePermissionChange('editShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editShipment" className="font-medium text-gray-700">Edit Shipments</label>
                      <p className="text-gray-500">Can modify existing shipments</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="deleteShipment"
                        type="checkbox"
                        checked={newUser.permissions.deleteShipment}
                        onChange={(e) => handlePermissionChange('deleteShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="deleteShipment" className="font-medium text-gray-700">Delete Shipments</label>
                      <p className="text-gray-500">Can remove shipments from the system</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="manageUsers"
                        type="checkbox"
                        checked={newUser.permissions.manageUsers}
                        onChange={(e) => handlePermissionChange('manageUsers', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="manageUsers" className="font-medium text-gray-700">Manage Users</label>
                      <p className="text-gray-500">Can create, edit, and delete users</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="manageVendors"
                        type="checkbox"
                        checked={newUser.permissions.manageVendors}
                        onChange={(e) => handlePermissionChange('manageVendors', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="manageVendors" className="font-medium text-gray-700">Manage Vendors</label>
                      <p className="text-gray-500">Can manage vendor information</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="viewReports"
                        type="checkbox"
                        checked={newUser.permissions.viewReports}
                        onChange={(e) => handlePermissionChange('viewReports', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="viewReports" className="font-medium text-gray-700">View Reports</label>
                      <p className="text-gray-500">Can access analytics and reports</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="exportData"
                        type="checkbox"
                        checked={newUser.permissions.exportData}
                        onChange={(e) => handlePermissionChange('exportData', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="exportData" className="font-medium text-gray-700">Export Data</label>
                      <p className="text-gray-500">Can export data from the system</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={newUser.name}
                    onChange={handleInputChange}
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
                    name="email"
                    value={newUser.email}
                    onChange={handleInputChange}
                    className={`input ${formErrors.email ? 'border-red-300' : ''}`}
                    placeholder="Enter email address"
                  />
                  {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password (Leave blank to keep unchanged)
                  </label>
                  <div className="relative">
                    <input
                      type={showPasswordField ? 'text' : 'password'}
                      name="password"
                      value={newUser.password}
                      onChange={handleInputChange}
                      className={`input pr-10 ${formErrors.password ? 'border-red-300' : ''}`}
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordField(!showPasswordField)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      {showPasswordField ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {formErrors.password && <p className="mt-1 text-sm text-red-600">{formErrors.password}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select
                    name="role"
                    value={newUser.role}
                    onChange={handleInputChange}
                    className={`input ${formErrors.role ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select a role</option>
                    <option value="Administrator">Administrator</option>
                    <option value="Procurement Manager">Procurement Manager</option>
                    <option value="Logistics Specialist">Logistics Specialist</option>
                    <option value="Compliance Officer">Compliance Officer</option>
                    <option value="Customs Specialist">Customs Specialist</option>
                    <option value="User">User</option>
                  </select>
                  {formErrors.role && <p className="mt-1 text-sm text-red-600">{formErrors.role}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={newUser.department}
                    onChange={handleInputChange}
                    className={`input ${formErrors.department ? 'border-red-300' : ''}`}
                    placeholder="Enter department"
                  />
                  {formErrors.department && <p className="mt-1 text-sm text-red-600">{formErrors.department}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={newUser.phone}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="Enter phone number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={newUser.status}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              {/* Permissions */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Permissions</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editCreateShipment"
                        type="checkbox"
                        checked={newUser.permissions.createShipment}
                        onChange={(e) => handlePermissionChange('createShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editCreateShipment" className="font-medium text-gray-700">Create Shipments</label>
                      <p className="text-gray-500">Can create new shipments in the system</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editViewShipment"
                        type="checkbox"
                        checked={newUser.permissions.viewShipment}
                        onChange={(e) => handlePermissionChange('viewShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editViewShipment" className="font-medium text-gray-700">View Shipments</label>
                      <p className="text-gray-500">Can view shipment details</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editEditShipment"
                        type="checkbox"
                        checked={newUser.permissions.editShipment}
                        onChange={(e) => handlePermissionChange('editShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editEditShipment" className="font-medium text-gray-700">Edit Shipments</label>
                      <p className="text-gray-500">Can modify existing shipments</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editDeleteShipment"
                        type="checkbox"
                        checked={newUser.permissions.deleteShipment}
                        onChange={(e) => handlePermissionChange('deleteShipment', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editDeleteShipment" className="font-medium text-gray-700">Delete Shipments</label>
                      <p className="text-gray-500">Can remove shipments from the system</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editManageUsers"
                        type="checkbox"
                        checked={newUser.permissions.manageUsers}
                        onChange={(e) => handlePermissionChange('manageUsers', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editManageUsers" className="font-medium text-gray-700">Manage Users</label>
                      <p className="text-gray-500">Can create, edit, and delete users</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editManageVendors"
                        type="checkbox"
                        checked={newUser.permissions.manageVendors}
                        onChange={(e) => handlePermissionChange('manageVendors', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editManageVendors" className="font-medium text-gray-700">Manage Vendors</label>
                      <p className="text-gray-500">Can manage vendor information</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editViewReports"
                        type="checkbox"
                        checked={newUser.permissions.viewReports}
                        onChange={(e) => handlePermissionChange('viewReports', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editViewReports" className="font-medium text-gray-700">View Reports</label>
                      <p className="text-gray-500">Can access analytics and reports</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="editExportData"
                        type="checkbox"
                        checked={newUser.permissions.exportData}
                        onChange={(e) => handlePermissionChange('exportData', e.target.checked)}
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="editExportData" className="font-medium text-gray-700">Export Data</label>
                      <p className="text-gray-500">Can export data from the system</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3 pt-6 border-t border-gray-200">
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
                  onClick={handleSubmit}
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