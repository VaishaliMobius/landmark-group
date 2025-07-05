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
  Receipt,
  CreditCard,
  BarChart3,
  Search,
  Plus,
  X
} from 'lucide-react';
import { useProcurementStore } from '../stores/procurementStore';
import ProcurementAssistant from '../components/ai/ProcurementAssistant';
import { useNavigate } from 'react-router-dom';
import usePermissions from '../hooks/usePermissions';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';

function FinanceControllerDashboard() {
  const navigate = useNavigate();
  const { getDashboardStats, invoices, purchaseOrders } = useProcurementStore();
  const permissions = usePermissions();
  const stats = getDashboardStats();
  
  // State for modals and interactions
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [showMetricDetail, setShowMetricDetail] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [timeframe, setTimeframe] = useState('month');

  // Filter invoices
  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Mock data for charts
  const spendingData = [
    { month: 'Jan', amount: 45000, budget: 50000 },
    { month: 'Feb', amount: 52000, budget: 50000 },
    { month: 'Mar', amount: 48000, budget: 50000 },
    { month: 'Apr', amount: 61000, budget: 55000 },
    { month: 'May', amount: 55000, budget: 55000 },
    { month: 'Jun', amount: 67000, budget: 60000 },
  ];

  const paymentStatusData = [
    { name: 'Paid', value: invoices.filter(inv => inv.status === 'paid').length, color: '#10B981' },
    { name: 'Approved', value: invoices.filter(inv => inv.status === 'approved').length, color: '#3B82F6' },
    { name: 'Pending', value: invoices.filter(inv => inv.status === 'pending').length, color: '#F59E0B' },
    { name: 'Rejected', value: invoices.filter(inv => inv.status === 'rejected').length, color: '#EF4444' }
  ];

  const cashFlowData = [
    { month: 'Jan', inflow: 120000, outflow: 95000 },
    { month: 'Feb', inflow: 135000, outflow: 110000 },
    { month: 'Mar', inflow: 125000, outflow: 105000 },
    { month: 'Apr', inflow: 145000, outflow: 125000 },
    { month: 'May', inflow: 155000, outflow: 130000 },
    { month: 'Jun', inflow: 170000, outflow: 145000 }
  ];

  const statsCards = [
    {
      title: 'Pending Invoices',
      value: stats.pendingInvoices,
      change: '+3.2%',
      changeType: 'increase', 
      icon: Receipt,
      color: 'bg-amber-500',
      details: {
        pending: invoices.filter(inv => inv.status === 'pending').length,
        approved: invoices.filter(inv => inv.status === 'approved').length,
        paid: invoices.filter(inv => inv.status === 'paid').length,
        rejected: invoices.filter(inv => inv.status === 'rejected').length
      },
      action: () => navigate('/invoices')
    },
    {
      title: 'Pending Payments',
      value: invoices.filter(inv => inv.status === 'approved').length,
      change: '-5.1%',
      changeType: 'decrease',
      icon: CreditCard,
      color: 'bg-blue-500',
      details: {
        amount: `$${invoices.filter(inv => inv.status === 'approved').reduce((sum, inv) => sum + inv.totalAmount, 0).toLocaleString()}`,
        earlyPaymentDiscount: '$2,450',
        avgProcessingTime: '2.3 days',
        pendingApprovals: stats.pendingApprovals
      },
      action: () => navigate('/payment-processing')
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
      title: 'Matching Exceptions',
      value: '5',
      change: '-2.3%',
      changeType: 'decrease',
      icon: AlertCircle,
      color: 'bg-red-500',
      details: {
        priceDiscrepancies: 2,
        quantityDiscrepancies: 1,
        missingDocuments: 2,
        avgResolutionTime: '1.8 days'
      },
      action: () => navigate('/three-way-matching')
    }
  ];

  const handleMetricClick = (metric) => {
    setSelectedMetric(metric);
    setShowMetricDetail(true);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid': return <CheckCircle className="w-4 h-4" />;
      case 'approved': return <CreditCard className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <X className="w-4 h-4" />;
      default: return <Receipt className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isOverdue = (dueDate, status) => {
    if (status === 'paid') return false;
    return new Date(dueDate) < new Date();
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
          <h1 className="text-3xl font-bold text-gray-900">Finance Controller Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your financial overview.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => navigate('/three-way-matching')}
            className="btn-secondary"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            3-Way Matching
          </button>
          <button 
            onClick={() => navigate('/payment-processing')}
            className="btn-primary"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Process Payments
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending vs Budget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Spending vs Budget</h3>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="input py-1 text-sm"
            >
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Bar dataKey="amount" fill="#3B82F6" name="Actual Spend" radius={[4, 4, 0, 0]} />
                <Bar dataKey="budget" fill="#E5E7EB" name="Budget" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Invoice Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoice Status Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {paymentStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} invoices`, '']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Cash Flow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Forecast</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashFlowData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              <Legend />
              <Bar dataKey="inflow" name="Cash Inflow" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outflow" name="Cash Outflow" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Pending Invoices */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Pending Invoices</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-9 py-1 text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input py-1 text-sm"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Invoice #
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
                  Due Date
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInvoices.slice(0, 5).map((invoice) => (
                <tr 
                  key={invoice.id}
                  className={`hover:bg-gray-50 ${isOverdue(invoice.dueDate, invoice.status) ? 'bg-red-50' : ''}`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600">
                    {invoice.invoiceNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {invoice.vendor}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${invoice.totalAmount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                      {getStatusIcon(invoice.status)}
                      <span className="ml-1 capitalize">{invoice.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(invoice.dueDate).toLocaleDateString()}
                    {isOverdue(invoice.dueDate, invoice.status) && (
                      <span className="ml-2 text-xs text-red-600">Overdue</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => {
                        setSelectedInvoice(invoice);
                        setShowInvoiceModal(true);
                      }}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
          <button 
            onClick={() => navigate('/invoices')}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View all invoices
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

      {/* Invoice Detail Modal */}
      {showInvoiceModal && selectedInvoice && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Invoice Details</h2>
                <button
                  onClick={() => {
                    setShowInvoiceModal(false);
                    setSelectedInvoice(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Invoice Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedInvoice.invoiceNumber}</h3>
                    <p className="text-sm text-gray-600">
                      Received: {new Date(selectedInvoice.receivedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`status-badge ${getStatusColor(selectedInvoice.status)}`}>
                    {getStatusIcon(selectedInvoice.status)}
                    <span className="ml-1 capitalize">{selectedInvoice.status}</span>
                  </span>
                </div>
                
                {/* Invoice Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Invoice Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Invoice Number:</span>
                        <span className="text-sm font-medium">{selectedInvoice.invoiceNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Vendor:</span>
                        <span className="text-sm font-medium">{selectedInvoice.vendor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Purchase Order:</span>
                        <span className="text-sm font-medium">{selectedInvoice.purchaseOrderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Due Date:</span>
                        <span className="text-sm font-medium">{selectedInvoice.dueDate}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Payment Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Subtotal:</span>
                        <span className="text-sm font-medium">${selectedInvoice.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Tax:</span>
                        <span className="text-sm font-medium">${selectedInvoice.taxAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Amount:</span>
                        <span className="text-sm font-medium">${selectedInvoice.totalAmount.toLocaleString()}</span>
                      </div>
                      {selectedInvoice.paymentDate && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Payment Date:</span>
                          <span className="text-sm font-medium">{new Date(selectedInvoice.paymentDate).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Line Items */}
                {selectedInvoice.items && selectedInvoice.items.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Invoice Items</h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {selectedInvoice.items.map((item, index) => (
                            <tr key={index}>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.unitPrice.toFixed(2)}</td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.total.toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowInvoiceModal(false);
                      setSelectedInvoice(null);
                    }}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  
                  {selectedInvoice.status === 'pending' && (
                    <button
                      onClick={() => navigate('/invoices')}
                      className="btn-primary"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Process Invoice
                    </button>
                  )}
                  
                  {selectedInvoice.status === 'approved' && (
                    <button
                      onClick={() => navigate('/payment-processing')}
                      className="btn-primary"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      Process Payment
                    </button>
                  )}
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

export default FinanceControllerDashboard;