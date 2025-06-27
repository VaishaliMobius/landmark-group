import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Users, 
  Mail,
  Phone,
  MapPin,
  Star,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  TrendingUp,
  Package,
  ChevronDown,
  ChevronUp,
  UserPlus,
  FileText,
  Shield,
  Clock,
  AlertTriangle,
  Award,
  Activity,
  BarChart3
} from 'lucide-react';
import { useProcurementStore } from '../stores/procurementStore';
import { useVendorOnboardingStore } from '../stores/vendorOnboardingStore';
import VendorPerformance from '../components/vendor/VendorPerformance';
import VendorOnboardingFlow from '../components/vendor/VendorOnboardingFlow';

function Vendors() {
  const { vendors, addVendor, updateVendor, deleteVendor } = useProcurementStore();
  const { onboardingRequests, createBuyerInitiatedRequest } = useVendorOnboardingStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [showPerformanceModal, setShowPerformanceModal] = useState(false);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [expandedVendor, setExpandedVendor] = useState(null);
  const [showCreateRequestModal, setShowCreateRequestModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // New vendor request form
  const [newRequest, setNewRequest] = useState({
    vendorName: '',
    category: '',
    businessJustification: '',
    estimatedValue: '',
    timeline: '',
    priority: 'medium',
    contactInfo: {
      email: '',
      phone: '',
      website: ''
    }
  });

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vendor.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || vendor.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusIcon = (status) => {
    return status === 'active' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />;
  };

  const getStatusColor = (status) => {
    return status === 'active' ? 'status-approved' : 'status-rejected';
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const categories = [...new Set(vendors.map(v => v.category))];

  const handleCreateRequest = (e) => {
    e.preventDefault();
    
    const requestData = {
      ...newRequest,
      requestedBy: 'Current User', // This would come from auth context
      department: 'Procurement',
      createdAt: new Date().toISOString()
    };
    
    createBuyerInitiatedRequest(requestData);
    setShowCreateRequestModal(false);
    
    // Reset form
    setNewRequest({
      vendorName: '',
      category: '',
      businessJustification: '',
      estimatedValue: '',
      timeline: '',
      priority: 'medium',
      contactInfo: {
        email: '',
        phone: '',
        website: ''
      }
    });
  };

  const getVendorOnboardingStatus = (vendorId) => {
    const request = onboardingRequests.find(req => req.vendorId === vendorId);
    return request ? request.status : 'not_started';
  };

  const renderVendorOverviewTab = (vendor) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h4 className="text-sm font-medium text-gray-500 mb-3">Contact Information</h4>
        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="w-4 h-4 mr-2" />
            <span>{vendor.email}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-2" />
            <span>{vendor.phone}</span>
          </div>
          <div className="flex items-start text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 mt-0.5" />
            <span>{vendor.address}</span>
          </div>
        </div>
        
        <h4 className="text-sm font-medium text-gray-500 mt-6 mb-3">Business Details</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Payment Terms:</span>
            <span className="font-medium">{vendor.paymentTerms}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Onboarded:</span>
            <span className="font-medium">{new Date(vendor.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Last Order:</span>
            <span className="font-medium">{new Date(vendor.lastOrderDate).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium text-gray-500 mb-3">Performance Metrics</h4>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">On-Time Delivery</span>
              <span className="text-sm font-medium">{vendor.performance.onTimeDelivery}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  vendor.performance.onTimeDelivery >= 90 ? 'bg-emerald-500' : 
                  vendor.performance.onTimeDelivery >= 80 ? 'bg-amber-500' : 'bg-red-500'
                }`} 
                style={{ width: `${vendor.performance.onTimeDelivery}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">Quality Rating</span>
              <span className="text-sm font-medium">{vendor.performance.qualityRating}/5</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  vendor.performance.qualityRating >= 4.5 ? 'bg-emerald-500' : 
                  vendor.performance.qualityRating >= 4 ? 'bg-amber-500' : 'bg-red-500'
                }`} 
                style={{ width: `${(vendor.performance.qualityRating / 5) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">Responsiveness</span>
              <span className="text-sm font-medium">{vendor.performance.responsiveness}/5</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  vendor.performance.responsiveness >= 4.5 ? 'bg-emerald-500' : 
                  vendor.performance.responsiveness >= 4 ? 'bg-amber-500' : 'bg-red-500'
                }`} 
                style={{ width: `${(vendor.performance.responsiveness / 5) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
        
        <h4 className="text-sm font-medium text-gray-500 mt-6 mb-3">Order Summary</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center text-sm text-gray-600 mb-1">
              <Package className="w-4 h-4 mr-1" />
              Orders
            </div>
            <p className="text-lg font-semibold text-gray-900">{vendor.totalOrders}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center text-sm text-gray-600 mb-1">
              <DollarSign className="w-4 h-4 mr-1" />
              Spend
            </div>
            <p className="text-lg font-semibold text-gray-900">${vendor.totalSpend.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center text-sm text-gray-600 mb-1">
              <TrendingUp className="w-4 h-4 mr-1" />
              On-Time
            </div>
            <p className="text-lg font-semibold text-gray-900">{vendor.performance.onTimeDelivery}%</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vendors</h1>
          <p className="text-gray-600 mt-2">Manage vendor relationships, onboarding, and performance metrics</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => setShowCreateRequestModal(true)}
            className="btn-secondary"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Request New Vendor
          </button>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Vendor
          </button>
        </div>
      </motion.div>

      {/* Search and Filters Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search vendors by name, email, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-3">
              <div className="min-w-[140px]">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              
              <div className="min-w-[160px]">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredVendors.length} of {vendors.length} vendors
              </span>
              <button className="btn-secondary">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Vendors Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        {filteredVendors.map((vendor, index) => (
          <motion.div
            key={vendor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-lg transition-all duration-200 border border-gray-200"
          >
            {/* Vendor Header */}
            <div 
              className="flex items-start justify-between cursor-pointer p-1"
              onClick={() => setExpandedVendor(expandedVendor === vendor.id ? null : vendor.id)}
            >
              <div className="flex-1">
                {/* Vendor Name and Status */}
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{vendor.name}</h3>
                  <span className={`status-badge ${getStatusColor(vendor.status)}`}>
                    {getStatusIcon(vendor.status)}
                    <span className="ml-1 capitalize">{vendor.status}</span>
                  </span>
                </div>
                
                {/* Rating and Category */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    {renderStars(vendor.rating)}
                    <span className="text-sm text-gray-600 ml-2 font-medium">{vendor.rating}/5</span>
                  </div>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                    {vendor.category}
                  </span>
                </div>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 max-w-md">
                  <div className="text-center">
                    <div className="flex items-center justify-center text-xs text-gray-500 mb-1">
                      <Package className="w-3 h-3 mr-1" />
                      Orders
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{vendor.totalOrders}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center text-xs text-gray-500 mb-1">
                      <DollarSign className="w-3 h-3 mr-1" />
                      Spend
                    </div>
                    <p className="text-sm font-semibold text-gray-900">${vendor.totalSpend.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center text-xs text-gray-500 mb-1">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      On-Time
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{vendor.performance.onTimeDelivery}%</p>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-1 ml-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVendor(vendor);
                    setShowOnboardingModal(true);
                  }}
                  className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="View Onboarding"
                >
                  <UserPlus className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVendor(vendor);
                    setShowPerformanceModal(true);
                  }}
                  className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                  title="View Performance"
                >
                  <BarChart3 className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                  title="Edit Vendor"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete Vendor"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="w-px h-6 bg-gray-200 mx-1"></div>
                {expandedVendor === vendor.id ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </div>
            
            {/* Expanded Content with Enhanced Tabs */}
            {expandedVendor === vendor.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-gray-200"
              >
                {/* Enhanced Tab Navigation */}
                <div className="flex flex-wrap gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
                      activeTab === 'overview'
                        ? 'bg-white text-primary-700 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('onboarding')}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
                      activeTab === 'onboarding'
                        ? 'bg-white text-primary-700 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Onboarding & Compliance
                  </button>
                  <button
                    onClick={() => setActiveTab('performance')}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
                      activeTab === 'performance'
                        ? 'bg-white text-primary-700 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Performance Analytics
                  </button>
                </div>

                {/* Tab Content with Better Structure */}
                <div className="bg-gray-50 rounded-lg p-6">
                  {activeTab === 'overview' && renderVendorOverviewTab(vendor)}
                  {activeTab === 'onboarding' && <VendorOnboardingFlow vendor={vendor} />}
                  {activeTab === 'performance' && <VendorPerformance vendor={vendor} />}
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Enhanced Empty State */}
      {filteredVendors.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all'
                ? 'No vendors found'
                : 'No vendors yet'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all'
                ? 'Try adjusting your search criteria or filters to find the vendors you\'re looking for.'
                : 'Get started by adding your first vendor or requesting a new vendor to be onboarded.'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && categoryFilter === 'all' && (
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button 
                  onClick={() => setShowCreateRequestModal(true)}
                  className="btn-secondary"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Request New Vendor
                </button>
                <button className="btn-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vendor Manually
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Create Vendor Request Modal */}
      {showCreateRequestModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Request New Vendor</h2>
                <button
                  onClick={() => setShowCreateRequestModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleCreateRequest} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Vendor Name
                    </label>
                    <input
                      type="text"
                      value={newRequest.vendorName}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, vendorName: e.target.value }))}
                      className="input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={newRequest.category}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, category: e.target.value }))}
                      className="input"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Estimated Annual Value
                    </label>
                    <input
                      type="number"
                      value={newRequest.estimatedValue}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, estimatedValue: e.target.value }))}
                      className="input"
                      placeholder="$"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      value={newRequest.priority}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, priority: e.target.value }))}
                      className="input"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Timeline
                    </label>
                    <input
                      type="text"
                      value={newRequest.timeline}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, timeline: e.target.value }))}
                      className="input"
                      placeholder="e.g., Q2 2024"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={newRequest.contactInfo.email}
                      onChange={(e) => setNewRequest(prev => ({ 
                        ...prev, 
                        contactInfo: { ...prev.contactInfo, email: e.target.value }
                      }))}
                      className="input"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Justification
                  </label>
                  <textarea
                    rows="4"
                    value={newRequest.businessJustification}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, businessJustification: e.target.value }))}
                    className="input"
                    placeholder="Explain why this vendor is needed..."
                    required
                  ></textarea>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowCreateRequestModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}

      {/* Vendor Performance Modal */}
      {showPerformanceModal && selectedVendor && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">{selectedVendor.name}</h2>
                  <span className={`status-badge ml-3 ${getStatusColor(selectedVendor.status)}`}>
                    {getStatusIcon(selectedVendor.status)}
                    <span className="ml-1 capitalize">{selectedVendor.status}</span>
                  </span>
                </div>
                <button
                  onClick={() => setShowPerformanceModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <VendorPerformance vendor={selectedVendor} />
              
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
                <button
                  onClick={() => setShowPerformanceModal(false)}
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Vendor Onboarding Modal */}
      {showOnboardingModal && selectedVendor && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">{selectedVendor.name} - Onboarding</h2>
                  <span className={`status-badge ml-3 ${getStatusColor(selectedVendor.status)}`}>
                    {getStatusIcon(selectedVendor.status)}
                    <span className="ml-1 capitalize">{selectedVendor.status}</span>
                  </span>
                </div>
                <button
                  onClick={() => setShowOnboardingModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <VendorOnboardingFlow vendor={selectedVendor} />
              
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
                <button
                  onClick={() => setShowOnboardingModal(false)}
                  className="btn-secondary"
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

export default Vendors;