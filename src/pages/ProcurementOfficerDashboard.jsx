import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Star,
  X,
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
  Truck,
  Search,
  Plus
} from 'lucide-react';
import { useProcurementStore } from '../stores/procurementStore';
import ProcurementAssistant from '../components/ai/ProcurementAssistant';
import { useNavigate } from 'react-router-dom';
import usePermissions from '../hooks/usePermissions';

function ProcurementOfficerDashboard() {
  const navigate = useNavigate();
  const { getDashboardStats, requisitions, purchaseOrders, vendors } = useProcurementStore();
  const permissions = usePermissions();
  const stats = getDashboardStats();
  
  // State for modals and interactions
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [showMetricDetail, setShowMetricDetail] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPOs, setFilteredPOs] = useState([]);

  // Filter states
  const [statusFilter, setStatusFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');

  // Recent requisitions
  const recentRequisitions = [...requisitions]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Recent purchase orders
  const recentPOs = [...purchaseOrders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Filter POs based on search and filters
  useState(() => {
    const filtered = purchaseOrders.filter(po => {
      const matchesSearch = 
        po.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        po.vendor.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || po.status === statusFilter;
      
      // Time filter
      let matchesTime = true;
      if (timeFilter !== 'all') {
        const poDate = new Date(po.createdAt);
        const now = new Date();
        const diffDays = Math.floor((now - poDate) / (1000 * 60 * 60 * 24));
        
        switch (timeFilter) {
          case 'today':
            matchesTime = diffDays < 1;
            break;
          case 'week':
            matchesTime = diffDays < 7;
            break;
          case 'month':
            matchesTime = diffDays < 30;
            break;
        }
      }
      
      return matchesSearch && matchesStatus && matchesTime;
    });
    
    setFilteredPOs(filtered);
  }, [searchTerm, statusFilter, timeFilter, purchaseOrders]);

  const statsCards = [
    {
      title: 'Active Requisitions',
      value: stats.totalRequisitions,
      change: '+8.2%',
      changeType: 'increase', 
      icon: FileText,
      color: 'bg-emerald-500',
      details: {
        pending: 2,
        approved: 1,
        draft: 0,
        avgProcessingTime: '3.2 days'
      },
      action: () => navigate('/requisitions')
    },
    {
      title: 'Purchase Orders',
      value: stats.totalPurchaseOrders,
      change: '+5.7%',
      changeType: 'increase',
      icon: ShoppingCart,
      color: 'bg-blue-500',
      details: {
        pending: 3,
        approved: 2,
        shipped: 1,
        received: 4
      },
      action: () => navigate('/purchase-orders')
    },
    {
      title: 'Goods Receipt',
      value: '12',
      change: '+2.3%',
      changeType: 'increase',
      icon: Package,
      color: 'bg-amber-500',
      details: {
        pending: 5,
        completed: 7,
        withIssues: 0,
        avgProcessingTime: '1.5 days'
      },
      action: () => navigate('/goods-receipt')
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'received': return <Package className="w-4 h-4" />;
      case 'shipped': return <Truck className="w-4 h-4" />;
      case 'draft': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'received': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Procurement Officer Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your procurement activity overview.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => navigate('/goods-receipt')}
            className="btn-secondary"
          >
            <Package className="w-4 h-4 mr-2" />
            Goods Receipt
          </button>
          <button 
            onClick={() => navigate('/requisitions')}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Requisition
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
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

      {/* Recent Requisitions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Requisitions</h3>
          <button 
            onClick={() => navigate('/requisitions')}
            className="btn-secondary text-sm"
          >
            <Plus className="w-4 h-4 mr-1" />
            New Requisition
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requisition
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requestor
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentRequisitions.map((req) => (
                <tr 
                  key={req.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate('/requisitions')}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600">
                    {req.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {req.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {req.requestor}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${req.totalAmount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>
                      {getStatusIcon(req.status)}
                      <span className="ml-1 capitalize">{req.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(req.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
          <button 
            onClick={() => navigate('/requisitions')}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View all requisitions
          </button>
        </div>
      </motion.div>

      {/* Recent Purchase Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Purchase Orders</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search POs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-9 py-1 text-sm"
              />
            </div>
            <button 
              onClick={() => navigate('/purchase-orders')}
              className="btn-primary text-sm"
            >
              <Plus className="w-4 h-4 mr-1" />
              New PO
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  PO Number
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vendor
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentPOs.map((po) => (
                <tr 
                  key={po.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate('/purchase-orders')}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600">
                    {po.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {po.vendor}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${po.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(po.status)}`}>
                      {getStatusIcon(po.status)}
                      <span className="ml-1 capitalize">{po.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(po.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {po.deliveryDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
          <button 
            onClick={() => navigate('/purchase-orders')}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View all purchase orders
          </button>
        </div>
      </motion.div>

      {/* Vendor Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Top Vendors</h3>
          <button 
            onClick={() => navigate('/vendors')}
            className="btn-secondary text-sm"
          >
            <Users className="w-4 h-4 mr-1" />
            Manage Vendors
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.slice(0, 3).map((vendor) => (
            <div 
              key={vendor.id}
              className="bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate('/vendors')}
            >
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-600" />
                </div>
                <div className="ml-3">
                  <h4 className="text-sm font-medium text-gray-900">{vendor.name}</h4>
                  <div className="flex items-center">
                    <div className="flex">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${
                            i < Math.floor(vendor.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">{vendor.rating}/5</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-white p-2 rounded border border-gray-200">
                  <p className="text-xs text-gray-500">On-Time</p>
                  <p className="text-sm font-medium text-gray-900">{vendor.performance.onTimeDelivery}%</p>
                </div>
                <div className="bg-white p-2 rounded border border-gray-200">
                  <p className="text-xs text-gray-500">Orders</p>
                  <p className="text-sm font-medium text-gray-900">{vendor.totalOrders}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
          <button 
            onClick={() => navigate('/vendors')}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View all vendors
          </button>
        </div>
      </motion.div>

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

      {/* AI Assistant */}
      <ProcurementAssistant />
    </div>
  );
}

export default ProcurementOfficerDashboard;