import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Shield, 
  Save, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  RefreshCw,
  UserPlus,
  Edit,
  Trash2,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import { useAuthStore, ROLES } from '../stores/authStore';
import { ACTION_PERMISSIONS } from '../constants/permissionMatrix';
import useRBAC from '../hooks/useRBAC';
import usePermissions from '../hooks/usePermissions';

function UserPermissionManagement() {
  const { isAdmin } = useRBAC();
  const permissions = usePermissions();
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [expandedUser, setExpandedUser] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [userPermissions, setUserPermissions] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  
  // Mock users data - in a real app, this would come from an API
  useEffect(() => {
    const mockUsers = [
      { 
        id: 'user-1',
        name: 'John Anderson',
        email: 'admin@landmark.com',
        role: ROLES.ADMINISTRATOR,
        department: 'IT',
        status: 'active',
        lastLogin: '2024-06-15T10:30:00Z',
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = true;
          return acc;
        }, {})
      },
      { 
        id: 'user-2',
        name: 'Sarah Wilson',
        email: 'manager@landmark.com',
        role: ROLES.PROCUREMENT_MANAGER,
        department: 'Procurement',
        status: 'active',
        lastLogin: '2024-06-15T09:15:00Z',
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.PROCUREMENT_MANAGER);
          return acc;
        }, {})
      },
      { 
        id: 'user-3',
        name: 'Michael Chen',
        email: 'user@landmark.com',
        role: ROLES.PROCUREMENT_OFFICER,
        department: 'Operations',
        status: 'active',
        lastLogin: '2024-06-14T16:45:00Z',
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.PROCUREMENT_OFFICER);
          return acc;
        }, {})
      },
      { 
        id: 'user-4',
        name: 'Emily Rodriguez',
        email: 'finance@landmark.com',
        role: ROLES.FINANCE_CONTROLLER,
        department: 'Finance',
        status: 'active',
        lastLogin: '2024-06-15T08:30:00Z',
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.FINANCE_CONTROLLER);
          return acc;
        }, {})
      },
      { 
        id: 'user-5',
        name: 'David Smith',
        email: 'vendor@example.com',
        role: ROLES.VENDOR,
        company: 'Global Electronics',
        status: 'active',
        lastLogin: '2024-06-14T11:20:00Z',
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.VENDOR);
          return acc;
        }, {})
      }
    ];
    
    setUsers(mockUsers);
  }, []);
  
  // Filter users based on search and role filter
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    
    return matchesSearch && matchesRole;
  });
  
  // Group permissions by category for better organization
  const permissionCategories = {
    'Requisition & PO': [
      'CREATE_REQUISITION',
      'EDIT_REQUISITION',
      'DELETE_REQUISITION',
      'APPROVE_REQUISITION',
      'CREATE_PO',
      'EDIT_PO',
      'DELETE_PO',
      'APPROVE_PO'
    ],
    'Goods & Invoices': [
      'CREATE_GOODS_RECEIPT',
      'PROCESS_INVOICE',
      'APPROVE_INVOICE',
      'CREATE_INVOICE',
      'PROCESS_PAYMENT'
    ],
    'Vendor Management': [
      'CREATE_VENDOR',
      'EDIT_VENDOR',
      'DELETE_VENDOR',
      'APPROVE_VENDOR',
      'CREATE_CONTRACT',
      'APPROVE_CONTRACT'
    ],
    'Shipment Management': [
      'CREATE_SHIPMENT',
      'TRACK_SHIPMENT',
      'MANAGE_DOCUMENTS',
      'MANAGE_EXCEPTIONS',
      'MANAGE_CUSTOMS'
    ],
    'Administration': [
      'MANAGE_USERS',
      'VIEW_AUDIT_LOG',
      'CONFIGURE_SYSTEM'
    ]
  };
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };
  
  // Handle user selection for permission editing
  const handleEditPermissions = (user) => {
    setSelectedUser(user);
    setUserPermissions({...user.permissions});
    setShowUserModal(true);
  };
  
  // Handle permission toggle
  const handlePermissionToggle = (permission) => {
    setUserPermissions(prev => ({
      ...prev,
      [permission]: !prev[permission]
    }));
  };
  
  // Save permissions
  const handleSavePermissions = () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      // Update user permissions
      const updatedUsers = users.map(user => {
        if (user.id === selectedUser.id) {
          return {
            ...user,
            permissions: userPermissions
          };
        }
        return user;
      });
      
      setUsers(updatedUsers);
      setIsSaving(false);
      setShowUserModal(false);
      setSelectedUser(null);
    }, 1000);
  };
  
  // Reset permissions to default based on role
  const handleResetPermissions = () => {
    const defaultPermissions = Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
      acc[permission] = ACTION_PERMISSIONS[permission].includes(selectedUser.role);
      return acc;
    }, {});
    
    setUserPermissions(defaultPermissions);
  };
  
  // Toggle all permissions in a category
  const handleToggleCategory = (category, value) => {
    const updatedPermissions = {...userPermissions};
    
    permissionCategories[category].forEach(permission => {
      updatedPermissions[permission] = value;
    });
    
    setUserPermissions(updatedPermissions);
  };
  
  // Check if all permissions in a category are enabled
  const isCategoryEnabled = (category) => {
    return permissionCategories[category].every(permission => userPermissions[permission]);
  };
  
  // Check if some permissions in a category are enabled
  const isCategoryPartiallyEnabled = (category) => {
    const enabled = permissionCategories[category].some(permission => userPermissions[permission]);
    return enabled && !isCategoryEnabled(category);
  };
  
  // Format permission name for display
  const formatPermissionName = (permission) => {
    return permission
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, l => l.toUpperCase());
  };
  
  // If not admin, show unauthorized message
  if (!isAdmin()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">
            You don't have permission to manage user permissions.
            This feature is restricted to administrators only.
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Permission Management</h1>
          <p className="text-gray-600 mt-2">Manage user roles and permissions across the system</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-secondary"
          >
            {isRefreshing ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Refreshing...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </>
            )}
          </button>
          <button className="btn-primary">
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </button>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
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
              <option value={ROLES.ADMINISTRATOR}>Administrator</option>
              <option value={ROLES.PROCUREMENT_MANAGER}>Procurement Manager</option>
              <option value={ROLES.PROCUREMENT_OFFICER}>Procurement Officer</option>
              <option value={ROLES.FINANCE_CONTROLLER}>Finance Controller</option>
              <option value={ROLES.VENDOR}>Vendor</option>
            </select>
            
            <button className="btn-secondary">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </motion.div>

      {/* Users List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredUsers.map((user) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                  <span className={`status-badge ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {user.status === 'active' ? (
                      <CheckCircle className="w-4 h-4 mr-1" />
                    ) : (
                      <XCircle className="w-4 h-4 mr-1" />
                    )}
                    {user.status}
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    {user.role}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <span className="font-medium mr-1">Email:</span>
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-1">Department:</span>
                    <span>{user.department || user.company || 'N/A'}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-1">Last Login:</span>
                    <span>{new Date(user.lastLogin).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => handleEditPermissions(user)}
                  className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Edit Permissions"
                >
                  <Shield className="w-5 h-5" />
                </button>
                <button
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit User"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete User"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setExpandedUser(expandedUser === user.id ? null : user.id)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="View Details"
                >
                  {expandedUser === user.id ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            
            {/* Expanded User Details */}
            {expandedUser === user.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-gray-200"
              >
                <h4 className="text-lg font-medium text-gray-900 mb-4">Permission Summary</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(permissionCategories).map(([category, permissions]) => (
                    <div key={category} className="bg-gray-50 p-4 rounded-lg">
                      <h5 className="font-medium text-gray-900 mb-2">{category}</h5>
                      <ul className="space-y-1">
                        {permissions.map(permission => (
                          <li key={permission} className="flex items-center text-sm">
                            {user.permissions[permission] ? (
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-500 mr-2" />
                            )}
                            <span className={user.permissions[permission] ? 'text-gray-900' : 'text-gray-500'}>
                              {formatPermissionName(permission)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => handleEditPermissions(user)}
                    className="btn-primary"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Edit Permissions
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || roleFilter !== 'all' ? 
              'Try adjusting your search or filters' : 
              'No users have been added to the system yet'
            }
          </p>
        </motion.div>
      )}

      {/* Permission Edit Modal */}
      {showUserModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">Edit User Permissions</h2>
                  <span className="ml-3 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    {selectedUser.role}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setShowUserModal(false);
                    setSelectedUser(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">{selectedUser.name}</h3>
                  <span className="ml-2 text-gray-600">({selectedUser.email})</span>
                </div>
                
                <div className="bg-amber-50 p-4 rounded-lg mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-amber-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-amber-800">Permission Override</h3>
                      <div className="mt-2 text-sm text-amber-700">
                        <p>You are about to modify permissions for this user. This will override the default permissions for their role.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                {Object.entries(permissionCategories).map(([category, permissions]) => (
                  <div key={category} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-900">{category}</h4>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleToggleCategory(category, true)}
                          className={`p-1 rounded ${
                            isCategoryEnabled(category) ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'
                          }`}
                          title="Enable All"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleCategory(category, false)}
                          className={`p-1 rounded ${
                            !isCategoryEnabled(category) && !isCategoryPartiallyEnabled(category) ? 'bg-red-100 text-red-800' : 'bg-gray-200 text-gray-600'
                          }`}
                          title="Disable All"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {permissions.map(permission => (
                        <div key={permission} className="flex items-center justify-between">
                          <div className="flex items-center">
                            {userPermissions[permission] ? (
                              <Unlock className="w-4 h-4 text-green-500 mr-2" />
                            ) : (
                              <Lock className="w-4 h-4 text-red-500 mr-2" />
                            )}
                            <span className="text-sm">{formatPermissionName(permission)}</span>
                          </div>
                          <button
                            onClick={() => handlePermissionToggle(permission)}
                            className={`p-2 rounded-full ${
                              userPermissions[permission] ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {userPermissions[permission] ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200 flex justify-between">
                <div>
                  <button
                    onClick={handleResetPermissions}
                    className="btn-secondary"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset to Role Defaults
                  </button>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowUserModal(false);
                      setSelectedUser(null);
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSavePermissions}
                    disabled={isSaving}
                    className="btn-primary"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Permissions
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default UserPermissionManagement;