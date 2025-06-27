import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Calendar, 
  CreditCard, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search, 
  Filter, 
  Download, 
  ArrowRight,
  TrendingUp,
  AlertCircle,
  FileText,
  Users,
  Zap,
  BarChart3,
  Eye
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';
import { format, addDays, differenceInDays } from 'date-fns';

function PaymentProcessing() {
  const { invoices, vendors } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentItems, setPaymentItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [paymentStats, setPaymentStats] = useState({
    totalDue: 0,
    earlyPaymentSavings: 0,
    overdueAmount: 0,
    upcomingAmount: 0,
    avgDaysToPay: 0
  });

  useEffect(() => {
    // Simulate API call to get payment data
    setTimeout(() => {
      generatePaymentData();
      setIsLoading(false);
    }, 1000);
  }, [invoices, vendors]);

  const generatePaymentData = () => {
    // Create payment items from invoices
    const items = [];
    let totalDue = 0;
    let earlyPaymentSavings = 0;
    let overdueAmount = 0;
    let upcomingAmount = 0;
    let totalDaysToPay = 0;
    let paidCount = 0;
    
    // For each invoice that's approved or pending
    invoices.filter(inv => inv.status === 'approved' || inv.status === 'pending').forEach(invoice => {
      const vendor = vendors.find(v => v.name === invoice.vendor);
      
      // Calculate due date and days remaining
      const dueDate = new Date(invoice.dueDate);
      const today = new Date();
      const daysRemaining = differenceInDays(dueDate, today);
      
      // Calculate early payment discount date (typically 10 days before due date)
      const discountDate = addDays(dueDate, -10);
      const discountEligible = today <= discountDate;
      
      // Calculate discount amount (typically 2%)
      const discountRate = 0.02;
      const discountAmount = discountEligible ? invoice.totalAmount * discountRate : 0;
      
      // Determine payment status
      let paymentStatus = 'scheduled';
      if (daysRemaining < 0) {
        paymentStatus = 'overdue';
        overdueAmount += invoice.totalAmount;
      } else if (daysRemaining <= 7) {
        paymentStatus = 'upcoming';
        upcomingAmount += invoice.totalAmount;
      }
      
      // For paid invoices, calculate days to pay
      if (invoice.status === 'paid' && invoice.paymentDate) {
        const paymentDate = new Date(invoice.paymentDate);
        const receivedDate = new Date(invoice.receivedDate);
        const daysToPay = differenceInDays(paymentDate, receivedDate);
        totalDaysToPay += daysToPay;
        paidCount++;
      }
      
      // Add to total due
      if (invoice.status !== 'paid') {
        totalDue += invoice.totalAmount;
        
        // Add potential early payment savings
        if (discountEligible) {
          earlyPaymentSavings += discountAmount;
        }
      }
      
      items.push({
        id: invoice.id,
        invoiceNumber: invoice.invoiceNumber,
        vendor: invoice.vendor,
        vendorId: vendor?.id,
        amount: invoice.totalAmount,
        currency: 'USD',
        dueDate: dueDate,
        receivedDate: new Date(invoice.receivedDate),
        status: invoice.status,
        paymentStatus: paymentStatus,
        paymentMethod: vendor?.paymentTerms === 'Net 15' ? 'ACH' : 'Check',
        discountEligible: discountEligible,
        discountDate: discountDate,
        discountRate: discountRate,
        discountAmount: discountAmount,
        daysRemaining: daysRemaining,
        priorityScore: calculatePriorityScore(daysRemaining, invoice.totalAmount, discountEligible),
        invoice: invoice
      });
    });
    
    // Calculate average days to pay
    const avgDaysToPay = paidCount > 0 ? Math.round(totalDaysToPay / paidCount) : 0;
    
    // Update payment stats
    setPaymentStats({
      totalDue,
      earlyPaymentSavings,
      overdueAmount,
      upcomingAmount,
      avgDaysToPay
    });
    
    // Sort by priority score (highest first)
    items.sort((a, b) => b.priorityScore - a.priorityScore);
    
    setPaymentItems(items);
  };

  const calculatePriorityScore = (daysRemaining, amount, discountEligible) => {
    // Higher score = higher priority
    let score = 0;
    
    // Overdue invoices get highest priority
    if (daysRemaining < 0) {
      score += 100 + Math.abs(daysRemaining) * 2; // More overdue = higher priority
    } else if (daysRemaining <= 7) {
      score += 50 + (7 - daysRemaining) * 5; // Closer to due date = higher priority
    } else {
      score += Math.max(0, 30 - daysRemaining); // Further from due date = lower priority
    }
    
    // Higher amounts get higher priority
    score += Math.min(50, amount / 1000); // Up to 50 points for amount
    
    // Discount eligible invoices get bonus points
    if (discountEligible) {
      score += 25;
    }
    
    return score;
  };

  const filteredItems = paymentItems.filter(item => {
    const matchesSearch = 
      item.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'approved' && item.status === 'approved') ||
                         (statusFilter === 'overdue' && item.paymentStatus === 'overdue') ||
                         (statusFilter === 'upcoming' && item.paymentStatus === 'upcoming') ||
                         (statusFilter === 'discount' && item.discountEligible);
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status, paymentStatus) => {
    if (status === 'paid') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Paid
        </span>
      );
    }
    
    switch (paymentStatus) {
      case 'overdue':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <AlertCircle className="w-3 h-3 mr-1" />
            Overdue
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            <Clock className="w-3 h-3 mr-1" />
            Due Soon
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Calendar className="w-3 h-3 mr-1" />
            Scheduled
          </span>
        );
    }
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowDetailModal(true);
  };

  const handleProcessPayment = () => {
    // Simulate processing the payment
    if (selectedItem) {
      const updatedItems = paymentItems.map(item => 
        item.id === selectedItem.id ? { 
          ...item, 
          status: 'paid',
          paymentStatus: 'paid',
          paymentDate: new Date()
        } : item
      );
      
      setPaymentItems(updatedItems);
      setShowDetailModal(false);
    }
  };

  const handleBatchPayment = () => {
    if (selectedInvoices.length === 0) return;
    
    // Simulate batch payment processing
    const updatedItems = paymentItems.map(item => 
      selectedInvoices.includes(item.id) ? { 
        ...item, 
        status: 'paid',
        paymentStatus: 'paid',
        paymentDate: new Date()
      } : item
    );
    
    setPaymentItems(updatedItems);
    setSelectedInvoices([]);
    setShowBatchModal(false);
  };

  const toggleInvoiceSelection = (id) => {
    setSelectedInvoices(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payment Processing</h1>
          <p className="text-gray-600 mt-2">Optimize cash flow and capture early payment discounts</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => setShowBatchModal(true)}
            className="btn-secondary"
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Batch Payment
          </button>
          <button className="btn-primary">
            <BarChart3 className="w-4 h-4 mr-2" />
            Payment Analytics
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
      >
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Due</p>
              <p className="text-2xl font-bold text-gray-900">${paymentStats.totalDue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Potential Savings</p>
              <p className="text-2xl font-bold text-green-600">${paymentStats.earlyPaymentSavings.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Overdue</p>
              <p className="text-2xl font-bold text-red-600">${paymentStats.overdueAmount.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Due in 7 Days</p>
              <p className="text-2xl font-bold text-amber-600">${paymentStats.upcomingAmount.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-amber-100 rounded-full">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Avg. Days to Pay</p>
              <p className="text-2xl font-bold text-purple-600">{paymentStats.avgDaysToPay}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
      >
        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by invoice number, vendor name, or amount..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap gap-4 mb-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="min-w-[160px] px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="all">All Invoices</option>
            <option value="approved">Approved</option>
            <option value="overdue">Overdue</option>
            <option value="upcoming">Due Soon</option>
            <option value="discount">Discount Eligible</option>
          </select>
          
          <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </button>
        </div>

        {/* Results Summary and Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Showing {filteredItems.length} of {paymentItems.length} invoices
          </div>
          
          <div className="flex items-center gap-3 mt-2 sm:mt-0">
            {(searchTerm || statusFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Clear filters
              </button>
            )}
            
            {/* Filter Summary */}
            {(searchTerm || statusFilter !== 'all') && (
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-gray-500">Filters:</span>
                {searchTerm && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                    Search: "{searchTerm}"
                  </span>
                )}
                {statusFilter !== 'all' && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                    Status: {statusFilter === 'approved' ? 'Approved' : 
                             statusFilter === 'overdue' ? 'Overdue' :
                             statusFilter === 'upcoming' ? 'Due Soon' :
                             statusFilter === 'discount' ? 'Discount Eligible' : statusFilter}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Payment Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
      >
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600">Loading payment data...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || statusFilter !== 'all' ? 'No matching invoices found' : 'No invoices for payment'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search terms or filters to find what you\'re looking for.' 
                : 'There are currently no invoices ready for payment processing.'}
            </p>
            {(searchTerm || statusFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                    <input 
                      type="checkbox" 
                      className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedInvoices(filteredItems.map(item => item.id));
                        } else {
                          setSelectedInvoices([]);
                        }
                      }}
                      checked={selectedInvoices.length === filteredItems.length && filteredItems.length > 0}
                    />
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Early Payment
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input 
                        type="checkbox" 
                        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                        checked={selectedInvoices.includes(item.id)}
                        onChange={() => toggleInvoiceSelection(item.id)}
                        disabled={item.status === 'paid'}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.invoiceNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.vendor}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      ${item.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(item.dueDate, 'MMM dd, yyyy')}
                      {item.daysRemaining < 0 ? (
                        <span className="ml-2 text-xs text-red-600">({Math.abs(item.daysRemaining)} days overdue)</span>
                      ) : (
                        <span className="ml-2 text-xs text-gray-500">({item.daysRemaining} days left)</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {getStatusBadge(item.status, item.paymentStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.discountEligible ? (
                        <div>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <Zap className="w-3 h-3 mr-1" />
                            Save ${item.discountAmount.toFixed(2)}
                          </span>
                          <div className="text-xs text-gray-500 mt-1">
                            Pay by {format(item.discountDate, 'MMM dd')}
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-500">Not eligible</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleViewDetails(item)}
                        className="text-primary-600 hover:text-primary-900 mr-3"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {item.status !== 'paid' && (
                        <button
                          onClick={() => {
                            setSelectedItem(item);
                            setShowDetailModal(true);
                          }}
                          className="text-green-600 hover:text-green-900"
                        >
                          <DollarSign className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Detail Modal */}
      {showDetailModal && selectedItem && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">Payment Details</h2>
                  {getStatusBadge(selectedItem.status, selectedItem.paymentStatus)}
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Invoice Number</p>
                    <p className="text-base font-medium text-gray-900">{selectedItem.invoiceNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Vendor</p>
                    <p className="text-base font-medium text-gray-900">{selectedItem.vendor}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Amount</p>
                    <p className="text-base font-medium text-gray-900">${selectedItem.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Due Date</p>
                    <p className="text-base font-medium text-gray-900">{format(selectedItem.dueDate, 'MMMM dd, yyyy')}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Payment Method</p>
                    <p className="text-base font-medium text-gray-900">{selectedItem.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Invoice Date</p>
                    <p className="text-base font-medium text-gray-900">{format(selectedItem.receivedDate, 'MMMM dd, yyyy')}</p>
                  </div>
                </div>
              </div>
              
              {/* Early Payment Discount */}
              {selectedItem.discountEligible && (
                <div className="bg-green-50 p-4 rounded-lg mb-6">
                  <div className="flex items-center mb-3">
                    <Zap className="w-5 h-5 text-green-600 mr-2" />
                    <h3 className="text-lg font-medium text-green-800">Early Payment Discount Available</h3>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Discount Rate:</span>
                      <span className="text-sm font-medium text-green-900">{(selectedItem.discountRate * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Discount Amount:</span>
                      <span className="text-sm font-medium text-green-900">${selectedItem.discountAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Pay By:</span>
                      <span className="text-sm font-medium text-green-900">{format(selectedItem.discountDate, 'MMMM dd, yyyy')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Discounted Amount:</span>
                      <span className="text-sm font-medium text-green-900">${(selectedItem.amount - selectedItem.discountAmount).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 text-sm text-green-700">
                    Pay this invoice by the discount date to save ${selectedItem.discountAmount.toFixed(2)}.
                  </div>
                </div>
              )}
              
              {/* Payment Details */}
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-medium text-blue-800 mb-3">Payment Details</h3>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-blue-700">Bank Account:</p>
                      <p className="text-sm font-medium text-blue-900">Operating Account (****1234)</p>
                    </div>
                    <div>
                      <p className="text-sm text-blue-700">Payment Date:</p>
                      <p className="text-sm font-medium text-blue-900">
                        {selectedItem.discountEligible 
                          ? format(selectedItem.discountDate, 'MMMM dd, yyyy') 
                          : format(selectedItem.dueDate, 'MMMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-blue-700">Payment Notes:</p>
                    <p className="text-sm text-blue-900">Reference: {selectedItem.invoiceNumber}</p>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="btn-secondary"
                >
                  Close
                </button>
                
                {selectedItem.status !== 'paid' && (
                  <button
                    onClick={handleProcessPayment}
                    className="btn-primary"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Process Payment
                  </button>
                )}
                
                {selectedItem.discountEligible && selectedItem.status !== 'paid' && (
                  <button
                    onClick={handleProcessPayment}
                    className="btn-success"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Apply Discount & Pay
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Batch Payment Modal */}
      {showBatchModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Batch Payment</h2>
                <button
                  onClick={() => setShowBatchModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600">
                  Select invoices to include in this batch payment. You can process multiple payments at once.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Selected Invoices</h3>
                  <span className="text-sm font-medium text-gray-700">
                    {selectedInvoices.length} invoices selected
                  </span>
                </div>
                
                {selectedInvoices.length === 0 ? (
                  <div className="text-center py-6">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">No invoices selected</p>
                  </div>
                ) : (
                  <div className="overflow-y-auto max-h-64">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-100">
                        <tr>
                          <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Invoice
                          </th>
                          <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Vendor
                          </th>
                          <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Due Date
                          </th>
                          <th scope="col" className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Remove
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paymentItems
                          .filter(item => selectedInvoices.includes(item.id))
                          .map((item) => (
                            <tr key={item.id}>
                              <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900">
                                {item.invoiceNumber}
                              </td>
                              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                                {item.vendor}
                              </td>
                              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                                ${item.amount.toLocaleString()}
                              </td>
                              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                                {format(item.dueDate, 'MMM dd, yyyy')}
                              </td>
                              <td className="px-4 py-2 whitespace-nowrap text-center">
                                <button
                                  onClick={() => toggleInvoiceSelection(item.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
                
                {selectedInvoices.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">Total Amount:</span>
                      <span className="text-lg font-bold text-gray-900">
                        ${paymentItems
                          .filter(item => selectedInvoices.includes(item.id))
                          .reduce((sum, item) => sum + item.amount, 0)
                          .toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-sm font-medium text-gray-700">Potential Savings:</span>
                      <span className="text-lg font-bold text-green-600">
                        ${paymentItems
                          .filter(item => selectedInvoices.includes(item.id) && item.discountEligible)
                          .reduce((sum, item) => sum + item.discountAmount, 0)
                          .toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-medium text-blue-800 mb-3">Payment Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-blue-700 mb-1">
                      Payment Method
                    </label>
                    <select className="input">
                      <option>ACH</option>
                      <option>Wire Transfer</option>
                      <option>Check</option>
                      <option>Credit Card</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-700 mb-1">
                      Payment Date
                    </label>
                    <input type="date" className="input" defaultValue={format(new Date(), 'yyyy-MM-dd')} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-blue-700 mb-1">
                      Payment Notes
                    </label>
                    <textarea className="input" rows="2" placeholder="Add any notes for this payment batch"></textarea>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowBatchModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                
                <button
                  onClick={handleBatchPayment}
                  disabled={selectedInvoices.length === 0}
                  className={`btn-primary ${selectedInvoices.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  Process Batch Payment
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default PaymentProcessing;