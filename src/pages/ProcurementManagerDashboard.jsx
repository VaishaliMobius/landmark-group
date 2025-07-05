import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown,
  ShoppingCart, 
  FileText, 
  Users, 
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Package,
  Eye,
  Calendar,
  ArrowRight,
  Filter,
  Download,
  RefreshCw,
  ChevronDown,
  BarChart3,
  Zap
} from 'lucide-react';
import { useProcurementStore } from '../stores/procurementStore';
import ProcurementMetrics from '../components/dashboard/ProcurementMetrics';
import ProcurementWorkflow from '../components/dashboard/ProcurementWorkflow';
import ProcurementAssistant from '../components/ai/ProcurementAssistant';
import VendorRecommendationEngine from '../components/ai/VendorRecommendationEngine';
import { useNavigate } from 'react-router-dom';
import usePermissions from '../hooks/usePermissions';

function ProcurementManagerDashboard() {
  const navigate = useNavigate();
  const { getDashboardStats, requisitions, purchaseOrders, invoices, approvals } = useProcurementStore();
  const permissions = usePermissions();
  const stats = getDashboardStats();
  
  // State for modals and interactions
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [showMetricDetail, setShowMetricDetail] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');

  // Filter states
  const [activityFilter, setActivityFilter] = useState('all');
  const [showActivityFilters, setShowActivityFilters] = useState(false);
  const [timeFilter, setTimeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: 'Urgent: High-value requisition needs approval',
      message: 'IT Equipment Upgrade ($15,000) requires your immediate attention',
      type: 'urgent',
      time: '5 min ago',
      unread: true,
      action: () => navigate('/approvals')
    },
    {
      id: 2,
      title: 'New vendor registration',
      message: 'Industrial Supply Co. has submitted registration',
      type: 'info',
      time: '2 hours ago',
      unread: true,
      action: () => navigate('/vendors')
    },
    {
      id: 3,
      title: 'Budget alert',
      message: 'Marketing department is approaching budget limit',
      type: 'warning',
      time: '3 hours ago',
      unread: false,
      action: () => navigate('/reports')
    }
  ];

  // Enhanced recent activities with more details
  const allActivities = [
    {
      id: 1,
      type: 'approval',
      title: 'PO Approval Required',
      description: 'PO-2024-002 needs your approval',
      amount: 15000,
      status: 'pending',
      time: '2 hours ago',
      timeValue: 2,
      icon: CheckCircle,
      iconColor: 'text-emerald-600',
      details: {
        requestor: 'Mike Chen',
        department: 'IT',
        items: ['Laptops (3)', 'Monitors (6)', 'Server Hardware (1)'],
        vendor: 'Global Electronics',
        nextStep: 'Approve or Reject'
      },
      action: () => navigate('/purchase-order-approval')
    },
    {
      id: 2,
      type: 'vendor',
      title: 'New vendor onboarding',
      description: 'EcoTech Solutions submitted onboarding documents',
      status: 'pending',
      time: '4 hours ago',
      timeValue: 4,
      icon: Users,
      iconColor: 'text-blue-600',
      details: {
        vendorName: 'EcoTech Solutions',
        category: 'Environmental Services',
        submissionProgress: '85%',
        nextStep: 'Review compliance documents'
      },
      action: () => navigate('/vendor-onboarding-dashboard')
    },
    {
      id: 3,
      type: 'alert',
      title: 'Supplier performance issue',
      description: 'Global Electronics delivery performance below threshold',
      status: 'urgent',
      time: '6 hours ago',
      timeValue: 6,
      icon: AlertCircle,
      iconColor: 'text-amber-600',
      details: {
        supplier: 'Global Electronics',
        metric: 'On-time delivery',
        current: '88%',
        threshold: '90%',
        nextStep: 'Review supplier performance'
      },
      action: () => navigate('/shipment/supplier-performance')
    },
    {
      id: 4,
      type: 'analytics',
      title: 'Spend analysis updated',
      description: 'Monthly spend analysis report is ready',
      status: 'info',
      time: '1 day ago',
      timeValue: 24,
      icon: BarChart3,
      iconColor: 'text-purple-600',
      details: {
        period: 'June 2024',
        totalSpend: '$67,000',
        topCategory: 'Technology',
        nextStep: 'Review spend analytics'
      },
      action: () => navigate('/executive-dashboard')
    }
  ];

  // Filter activities based on current filters
  const filteredActivities = allActivities.filter(activity => {
    // Type filter
    if (activityFilter !== 'all' && activity.type !== activityFilter) {
      return false;
    }
    
    // Time filter
    if (timeFilter !== 'all') {
      const hours = activity.timeValue;
      switch (timeFilter) {
        case 'today':
          if (hours > 24) return false;
          break;
        case 'week':
          if (hours > 168) return false; // 7 days
          break;
        case 'month':
          if (hours > 720) return false; // 30 days
          break;
      }
    }
    
    // Status filter
    if (statusFilter !== 'all' && activity.status !== statusFilter) {
      return false;
    }
    
    return true;
  });

  const statsCards = [
    {
      title: 'Pending Approvals',
      value: stats.pendingApprovals,
      change: '-5.1%',
      changeType: 'decrease',
      icon: Clock,
      color: 'bg-amber-500',
      details: {
        urgent: 1,
        highValue: 2,
        overdue: 0,
        avgResponseTime: '1.8 days'
      },
      action: () => navigate('/approvals')
    },
    {
      title: 'Active Vendors',
      value: stats.activeVendors,
      change: '+3.8%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-purple-500',
      details: {
        preferred: 2,
        standard: 1,
        newRegistrations: 1,
        avgRating: '4.6/5'
      },
      action: () => navigate('/vendors')
    },
    {
      title: 'Total Spend',
      value: `$${stats.totalSpend.toLocaleString()}`,
      change: '+12.5%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-primary-500',
      details: {
        thisMonth: '$67,000',
        lastMonth: '$59,500',
        budget: '$75,000',
        remaining: '$8,000'
      },
      action: () => navigate('/reports')
    },
    {
      title: 'Compliance Rate',
      value: '94.5%',
      change: '+2.3%',
      changeType: 'increase',
      icon: CheckCircle,
      color: 'bg-green-500',
      details: {
        documentCompliance: '96%',
        contractCompliance: '93%',
        regulatoryCompliance: '95%',
        issues: 2
      },
      action: () => navigate('/reports')
    }
  ];

  const handleActivityClick = (activity) => {
    setSelectedActivity(activity);
    setShowActivityModal(true);
  };

  const handleMetricClick = (metric) => {
    setSelectedMetric(metric);
    setShowMetricDetail(true);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'urgent': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning': return <Clock className="w-5 h-5 text-amber-500" />;
      default: return <FileText className="w-5 h-5 text-blue-500" />;
    }
  };

  const handleRefreshActivities = () => {
    // Simulate refresh by resetting filters and showing a brief loading state
    setActivityFilter('all');
    setTimeFilter('all');
    setStatusFilter('all');
  };

  const clearAllFilters = () => {
    setActivityFilter('all');
    setTimeFilter('all');
    setStatusFilter('all');
  };

  const hasActiveFilters = activityFilter !== 'all' || timeFilter !== 'all' || statusFilter !== 'all';

  const handleVendorSelect = (vendor) => {
    navigate(`/vendors?search=${encodeURIComponent(vendor.name)}`);
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Procurement Manager Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what needs your attention today.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => setShowNotifications(true)}
            className="btn-secondary relative"
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            Alerts
            {notifications.filter(n => n.unread).length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {notifications.filter(n => n.unread).length}
              </span>
            )}
          </button>
          <button 
            onClick={() => setShowRecommendations(!showRecommendations)}
            className="btn-secondary"
          >
            <Zap className="w-4 h-4 mr-2" />
            AI Insights
          </button>
          <button 
            onClick={() => navigate('/purchase-order-approval')}
            className="btn-primary"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Pending Approvals
          </button>
        </div>
      </motion.div>

      {/* Enhanced Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            className="card cursor-pointer hover:shadow-lg transition-all duration-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            whileHover={{ y: -2 }}
            onClick={() => handleMetricClick(stat)}
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <div className="flex items-center mt-1">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className={`flex items-center ml-2 text-sm ${
                    stat.changeType === 'increase' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {stat.changeType === 'increase' ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    {stat.change}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* AI Recommendations (Conditional) */}
      {showRecommendations && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <VendorRecommendationEngine 
            category={selectedCategory}
            onSelect={handleVendorSelect}
          />
        </motion.div>
      )}

      {/* Enhanced Recent Activities with Working Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Approval Queue</h3>
          <div className="flex gap-2">
            <div className="relative">
              <button 
                onClick={() => setShowActivityFilters(!showActivityFilters)}
                className={`btn-secondary text-sm ${hasActiveFilters ? 'bg-primary-50 text-primary-700 border-primary-200' : ''}`}
              >
                <Filter className="w-4 h-4 mr-1" />
                Filter
                {hasActiveFilters && (
                  <span className="ml-1 bg-primary-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {[activityFilter, timeFilter, statusFilter].filter(f => f !== 'all').length}
                  </span>
                )}
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showActivityFilters ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Filter Dropdown */}
              {showActivityFilters && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                  <div className="p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type</label>
                      <select
                        value={activityFilter}
                        onChange={(e) => setActivityFilter(e.target.value)}
                        className="w-full input text-sm"
                      >
                        <option value="all">All Types</option>
                        <option value="approval">Approvals</option>
                        <option value="vendor">Vendor Activities</option>
                        <option value="alert">Alerts</option>
                        <option value="analytics">Analytics</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
                      <select
                        value={timeFilter}
                        onChange={(e) => setTimeFilter(e.target.value)}
                        className="w-full input text-sm"
                      >
                        <option value="all">All Time</option>
                        <option value="today">Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full input text-sm"
                      >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="urgent">Urgent</option>
                        <option value="info">Informational</option>
                      </select>
                    </div>
                    
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <button
                        onClick={clearAllFilters}
                        className="text-sm text-gray-600 hover:text-gray-800"
                      >
                        Clear All
                      </button>
                      <button
                        onClick={() => setShowActivityFilters(false)}
                        className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Apply Filters
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleRefreshActivities}
              className="btn-secondary text-sm"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Refresh
            </button>
          </div>
        </div>
        
        {/* Filter Summary */}
        {hasActiveFilters && (
          <div className="mb-4 flex flex-wrap gap-2">
            {activityFilter !== 'all' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Type: {activityFilter.replace('_', ' ')}
                <button
                  onClick={() => setActivityFilter('all')}
                  className="ml-1 text-primary-600 hover:text-primary-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {timeFilter !== 'all' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Time: {timeFilter}
                <button
                  onClick={() => setTimeFilter('all')}
                  className="ml-1 text-primary-600 hover:text-primary-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {statusFilter !== 'all' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Status: {statusFilter}
                <button
                  onClick={() => setStatusFilter('all')}
                  className="ml-1 text-primary-600 hover:text-primary-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}
        
        <div className="space-y-4">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
              <motion.div 
                key={activity.id} 
                className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => handleActivityClick(activity)}
                whileHover={{ x: 4 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className={`flex-shrink-0 ${activity.iconColor}`}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <div className="flex items-center space-x-2">
                      {activity.amount && (
                        <span className="text-sm font-medium text-gray-900">
                          ${activity.amount.toLocaleString()}
                        </span>
                      )}
                      <Eye className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-gray-500">{activity.time}</p>
                    {activity.status && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activity.status === 'approved' ? 'bg-green-100 text-green-800' :
                        activity.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                        activity.status === 'urgent' ? 'bg-red-100 text-red-800' :
                        activity.status === 'info' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {activity.status}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-8">
              <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
              <p className="text-gray-600 mb-4">
                No activities match your current filter criteria.
              </p>
              <button
                onClick={clearAllFilters}
                className="btn-secondary"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
        
        {filteredActivities.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Showing {filteredActivities.length} of {allActivities.length} activities
            </span>
            <button 
              onClick={() => navigate('/approvals')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View all approvals
            </button>
          </div>
        )}
      </motion.div>

      {/* Procurement Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <ProcurementMetrics />
      </motion.div>

      {/* Activity Detail Modal */}
      {showActivityModal && selectedActivity && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <selectedActivity.icon className={`w-6 h-6 mr-3 ${selectedActivity.iconColor}`} />
                  <h2 className="text-xl font-semibold text-gray-900">{selectedActivity.title}</h2>
                </div>
                <button
                  onClick={() => setShowActivityModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-600">{selectedActivity.description}</p>
                
                {selectedActivity.details && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-3">Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {Object.entries(selectedActivity.details).map(([key, value]) => (
                        <div key={key}>
                          <span className="font-medium text-gray-700 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <div className="text-gray-600">
                            {Array.isArray(value) ? (
                              <ul className="list-disc list-inside">
                                {value.map((item, index) => (
                                  <li key={index}>{item}</li>
                                ))}
                              </ul>
                            ) : (
                              value
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowActivityModal(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      selectedActivity.action();
                      setShowActivityModal(false);
                    }}
                    className="btn-primary"
                  >
                    Take Action
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Metric Detail Modal */}
      {showMetricDetail && selectedMetric && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${selectedMetric.color} mr-3`}>
                    <selectedMetric.icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">{selectedMetric.title}</h2>
                </div>
                <button
                  onClick={() => setShowMetricDetail(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">{selectedMetric.value}</div>
                  <div className={`text-sm ${
                    selectedMetric.changeType === 'increase' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {selectedMetric.change} from last month
                  </div>
                </div>
                
                {selectedMetric.details && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-3">Breakdown</h3>
                    <div className="space-y-2 text-sm">
                      {Object.entries(selectedMetric.details).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="font-medium text-gray-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowMetricDetail(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      selectedMetric.action();
                      setShowMetricDetail(false);
                    }}
                    className="btn-primary"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[80vh] overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Alerts & Notifications</h2>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="overflow-y-auto max-h-96">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                    notification.unread ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => {
                    notification.action();
                    setShowNotifications(false);
                  }}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-3">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">
                          {notification.title}
                        </p>
                        {notification.unread && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 text-center border-t border-gray-200">
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                Mark all as read
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* AI Assistant */}
      <ProcurementAssistant />
    </div>
  );
}

export default ProcurementManagerDashboard;