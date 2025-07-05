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
  Plus,
  X,
  Copy
} from 'lucide-react';
import { useAuthStore, ROLES } from '../stores/authStore';
import { ACTION_PERMISSIONS } from '../constants/permissionMatrix';
import useRBAC from '../hooks/useRBAC';

function RoleManagement() {
  const { isAdmin } = useRBAC();
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rolePermissions, setRolePermissions] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleDescription, setNewRoleDescription] = useState('');
  
  // Mock roles data - in a real app, this would come from an API
  useEffect(() => {
    const mockRoles = [
      {
        id: 'role-1',
        name: ROLES.ADMINISTRATOR,
        description: 'Full system access with all permissions',
        userCount: 1,
        isSystem: true,
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = true;
          return acc;
        }, {})
      },
      {
        id: 'role-2',
        name: ROLES.PROCUREMENT_MANAGER,
        description: 'Manages procurement processes and approvals',
        userCount: 1,
        isSystem: true,
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.PROCUREMENT_MANAGER);
          return acc;
        }, {})
      },
      {
        id: 'role-3',
        name: ROLES.PROCUREMENT_OFFICER,
        description: 'Handles day-to-day procurement activities',
        userCount: 1,
        isSystem: true,
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.PROCUREMENT_OFFICER);
          return acc;
        }, {})
      },
      {
        id: 'role-4',
        name: ROLES.FINANCE_CONTROLLER,
        description: 'Manages financial aspects of procurement',
        userCount: 1,
        isSystem: true,
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.FINANCE_CONTROLLER);
          return acc;
        }, {})
      },
      {
        id: 'role-5',
        name: ROLES.VENDOR,
        description: 'External supplier with limited access',
        userCount: 2,
        isSystem: true,
        permissions: Object.keys(ACTION_PERMISSIONS).reduce((acc, permission) => {
          acc[permission] = ACTION_PERMISSIONS[permission].includes(ROLES.VENDOR);
          return acc;
        }, {})
      },
      {
        id: 'role-6',
        name: 'Custom Role',
        description: 'Custom role with specific permissions',
        userCount: 0,
        isSystem: false,
        permissions: {
          CREATE_REQUISITION: true,
          EDIT_REQUISITION: true,
          VIEW_AUDIT_LOG: true,
          TRACK_SHIPMENT: true
        }
      }
    ];
    
    setRoles(mockRoles);
  }, []);
  
  // Filter roles based on search
  const filteredRoles = roles.filter(role => {
    return role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           role.description.toLowerCase().includes(searchTerm.toLowerCase());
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
  
  // Handle role selection for permission editing
  const handleEditRole = (role) => {
    setSelectedRole(role);
    setRolePermissions({...role.permissions});
    setNewRoleName(role.name);
    setNewRoleDescription(role.description);
    setIsCreating(false);
    setShowRoleModal(true);
  };
  
  // Handle creating a new role
  const handleCreateRole = () => {
    setSelectedRole(null);
    setRolePermissions({});
    setNewRoleName('');
    setNewRoleDescription('');
    setIsCreating(true);
    setShowRoleModal(true);
  };
  
  // Handle permission toggle
  const handlePermissionToggle = (permission) => {
    setRolePermissions(prev => ({
      ...prev,
      [permission]: !prev[permission]
    }));
  };
  
  // Save role
  const handleSaveRole = () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      if (isCreating) {
        // Create new role
        const newRole = {
          id: `role-${Date.now()}`,
          name: newRoleName,
          description: newRoleDescription,
          userCount: 0,
          isSystem: false,
          permissions: rolePermissions
        };
        
        setRoles([...roles, newRole]);
      } else {
        // Update existing role
        const updatedRoles = roles.map(role => {
          if (role.id === selectedRole.id) {
            return {
              ...role,
              name: newRoleName,
              description: newRoleDescription,
              permissions: rolePermissions
            };
          }
          return role;
        });
        
        setRoles(updatedRoles);
      }
      
      setIsSaving(false);
      setShowRoleModal(false);
      setSelectedRole(null);
    }, 1000);
  };
  
  // Delete role
  const handleDeleteRole = (roleId) => {
    // Don't allow deleting system roles
    const role = roles.find(r => r.id === roleId);
    if (role.isSystem) {
      alert('System roles cannot be deleted');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this role?')) {
      setRoles(roles.filter(role => role.id !== roleId));
    }
  };
  
  // Clone role
  const handleCloneRole = (role) => {
    const clonedRole = {
      id: `role-${Date.now()}`,
      name: `${role.name} (Copy)`,
      description: role.description,
      userCount: 0,
      isSystem: false,
      permissions: {...role.permissions}
    };
    
    setRoles([...roles, clonedRole]);
  };
  
  // Format permission name for display
  const formatPermissionName = (permission) => {
    return permission
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, l => l.toUpperCase());
  };
  
  // Toggle all permissions in a category
  const handleToggleCategory = (category, value) => {
    const updatedPermissions = {...rolePermissions};
    
    permissionCategories[category].forEach(permission => {
      updatedPermissions[permission] = value;
    });
    
    setRolePermissions(updatedPermissions);
  };
  
  // Check if all permissions in a category are enabled
  const isCategoryEnabled = (category) => {
    return permissionCategories[category].every(permission => 
      rolePermissions[permission] === true
    );
  };
  
  // Check if some permissions in a category are enabled
  const isCategoryPartiallyEnabled = (category) => {
    const enabled = permissionCategories[category].some(permission => 
      rolePermissions[permission] === true
    );
    return enabled && !isCategoryEnabled(category);
  };
  
  // If not admin, show unauthorized message
  if (!isAdmin()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">
            You don't have permission to manage roles.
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
          <h1 className="text-3xl font-bold text-gray-900">Role Management</h1>
          <p className="text-gray-600 mt-2">Create and manage roles with specific permission sets</p>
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
          <button 
            onClick={handleCreateRole}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Role
          </button>
        </div>
      </motion.div>

      {/* Search */}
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
                placeholder="Search roles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Roles List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredRoles.map((role) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                  {role.isSystem && (
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      System Role
                    </span>
                  )}
                </div>
                
                <p className="text-gray-600 mb-3">{role.description}</p>
                
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-1 text-gray-400" />
                  <span>{role.userCount} {role.userCount === 1 ? 'user' : 'users'}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => handleEditRole(role)}
                  className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Edit Role"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleCloneRole(role)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Clone Role"
                >
                  <Copy className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDeleteRole(role.id)}
                  className={`p-2 ${
                    role.isSystem ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                  } rounded-lg transition-colors`}
                  title={role.isSystem ? 'System roles cannot be deleted' : 'Delete Role'}
                  disabled={role.isSystem}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredRoles.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No roles found</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? 
              'Try adjusting your search' : 
              'No roles have been created yet'
            }
          </p>
          {!searchTerm && (
            <button 
              onClick={handleCreateRole}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create First Role
            </button>
          )}
        </motion.div>
      )}

      {/* Role Edit/Create Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {isCreating ? 'Create New Role' : 'Edit Role'}
                </h2>
                <button
                  onClick={() => {
                    setShowRoleModal(false);
                    setSelectedRole(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role Name
                    </label>
                    <input
                      type="text"
                      value={newRoleName}
                      onChange={(e) => setNewRoleName(e.target.value)}
                      className="input"
                      placeholder="Enter role name"
                      disabled={selectedRole?.isSystem}
                    />
                    {selectedRole?.isSystem && (
                      <p className="mt-1 text-xs text-amber-600">System role names cannot be changed</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <input
                      type="text"
                      value={newRoleDescription}
                      onChange={(e) => setNewRoleDescription(e.target.value)}
                      className="input"
                      placeholder="Enter role description"
                    />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Permissions</h3>
                  
                  {selectedRole?.isSystem && (
                    <div className="bg-amber-50 p-4 rounded-lg mb-6">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <AlertTriangle className="h-5 w-5 text-amber-400" />
                        </div>
                        <div className="ml-3">
                          <h3 className="text-sm font-medium text-amber-800">System Role</h3>
                          <div className="mt-2 text-sm text-amber-700">
                            <p>This is a system role. Modifying its permissions may affect system functionality.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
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
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {permissions.map(permission => (
                            <div key={permission} className="flex items-center justify-between bg-white p-2 rounded border border-gray-200">
                              <span className="text-sm">{formatPermissionName(permission)}</span>
                              <button
                                onClick={() => handlePermissionToggle(permission)}
                                className={`p-2 rounded-full ${
                                  rolePermissions[permission] ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {rolePermissions[permission] ? (
                                  <CheckCircle className="w-4 h-4" />
                                ) : (
                                  <XCircle className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowRoleModal(false);
                    setSelectedRole(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveRole}
                  disabled={isSaving || !newRoleName.trim()}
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
                      {isCreating ? 'Create Role' : 'Save Changes'}
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default RoleManagement;