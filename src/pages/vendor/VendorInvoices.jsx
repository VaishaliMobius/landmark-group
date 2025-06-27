import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Receipt, 
  Calendar,
  DollarSign,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  Download,
  CreditCard,
  Plus,
  FileText
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useProcurementStore } from '../../stores/procurementStore';

function VendorInvoices() {
  const { user } = useAuthStore();
  const { invoices, purchaseOrders, addInvoice } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  
  // New invoice form state
  const [newInvoice, setNewInvoice] = useState({
    invoiceNumber: '',
    purchaseOrderId: '',
    amount: '',
    taxAmount: '',
    dueDate: '',
    items: []
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter invoices for this vendor
  const vendorInvoices = invoices.filter(inv => inv.vendor === user.name || inv.vendorId === user.vendorId);
  
  // Get eligible POs for creating invoices (approved, confirmed, shipped, received)
  const eligiblePOs = purchaseOrders.filter(po => 
    (po.vendor === user.name || po.vendorId === user.vendorId) && 
    ['approved', 'confirmed', 'shipped', 'received'].includes(po.status)
  );
  
  const filteredInvoices = vendorInvoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid': return <CheckCircle className="w-4 h-4" />;
      case 'approved': return <CreditCard className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <Receipt className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'approved': return 'status-approved';
      case 'pending': return 'status-pending';
      case 'rejected': return 'status-rejected';
      default: return 'status-draft';
    }
  };

  const isOverdue = (dueDate, status) => {
    if (status === 'paid') return false;
    return new Date(dueDate) < new Date();
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewInvoice(prev => ({ ...prev, [name]: value }));
    
    // If selecting a PO, auto-populate items and amount
    if (name === 'purchaseOrderId' && value) {
      const selectedPO = eligiblePOs.find(po => po.id === value);
      if (selectedPO) {
        setNewInvoice(prev => ({
          ...prev,
          amount: selectedPO.total.toString(),
          taxAmount: (selectedPO.total * 0.08).toFixed(2), // Example tax calculation
          items: selectedPO.items
        }));
      }
    }
    
    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };
  
  const validateForm = () => {
    const errors = {};
    
    if (!newInvoice.invoiceNumber.trim()) errors.invoiceNumber = 'Invoice number is required';
    if (!newInvoice.purchaseOrderId) errors.purchaseOrderId = 'Purchase order is required';
    if (!newInvoice.amount || isNaN(newInvoice.amount) || parseFloat(newInvoice.amount) <= 0) {
      errors.amount = 'Valid amount is required';
    }
    if (!newInvoice.dueDate) errors.dueDate = 'Due date is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Calculate total amount
    const totalAmount = parseFloat(newInvoice.amount) + parseFloat(newInvoice.taxAmount || 0);
    
    // Get PO details
    const selectedPO = eligiblePOs.find(po => po.id === newInvoice.purchaseOrderId);
    
    // Create new invoice
    const invoiceData = {
      invoiceNumber: newInvoice.invoiceNumber,
      vendor: user.name,
      vendorId: user.vendorId,
      purchaseOrderId: newInvoice.purchaseOrderId,
      amount: parseFloat(newInvoice.amount),
      taxAmount: parseFloat(newInvoice.taxAmount || 0),
      totalAmount: totalAmount,
      status: 'pending',
      dueDate: newInvoice.dueDate,
      receivedDate: new Date().toISOString(),
      items: newInvoice.items
    };
    
    // Simulate API call
    setTimeout(() => {
      addInvoice(invoiceData);
      setIsSubmitting(false);
      setShowCreateModal(false);
      
      // Reset form
      setNewInvoice({
        invoiceNumber: '',
        purchaseOrderId: '',
        amount: '',
        taxAmount: '',
        dueDate: '',
        items: []
      });
    }, 1000);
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
          <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-600 mt-2">Manage your invoices and payments</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button 
            className="btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="paid">Paid</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="btn-secondary">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </motion.div>

      {/* Invoices List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredInvoices.map((invoice, index) => (
          <motion.div
            key={invoice.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className={`card hover:shadow-md transition-shadow cursor-pointer ${
              isOverdue(invoice.dueDate, invoice.status) ? 'border-l-4 border-red-500' : ''
            }`}
            onClick={() => {
              setSelectedInvoice(invoice);
              setShowInvoiceModal(true);
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{invoice.invoiceNumber}</h3>
                  <span className={`status-badge ${getStatusColor(invoice.status)}`}>
                    {getStatusIcon(invoice.status)}
                    <span className="ml-1 capitalize">{invoice.status}</span>
                  </span>
                  {isOverdue(invoice.dueDate, invoice.status) && (
                    <span className="status-badge bg-red-100 text-red-800">
                      Overdue
                    </span>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    <span>PO: {invoice.purchaseOrderId}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span>${invoice.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Due: {invoice.dueDate}</span>
                  </div>
                  <div className="flex items-center">
                    <Receipt className="w-4 h-4 mr-2" />
                    <span>{invoice.items?.length || 0} items</span>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Amount:</span> ${invoice.amount.toLocaleString()} • 
                    <span className="font-medium ml-2">Tax:</span> ${invoice.taxAmount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">Submitted:</span> {new Date(invoice.receivedDate).toLocaleDateString()}
                    {invoice.paymentDate && (
                      <>
                        <span className="font-medium ml-4">Paid:</span> {new Date(invoice.paymentDate).toLocaleDateString()}
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button 
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Download className="w-4 h-4" />
                </button>
                <button 
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedInvoice(invoice);
                    setShowInvoiceModal(true);
                  }}
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredInvoices.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices found</h3>
          <p className="text-gray-600">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'Get started by creating your first invoice'
            }
          </p>
        </motion.div>
      )}
      
      {/* Create Invoice Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Invoice</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="invoiceNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Invoice Number
                    </label>
                    <input
                      id="invoiceNumber"
                      name="invoiceNumber"
                      type="text"
                      value={newInvoice.invoiceNumber}
                      onChange={handleInputChange}
                      className={`input ${formErrors.invoiceNumber ? 'border-red-300' : ''}`}
                      placeholder="INV-XXXX"
                    />
                    {formErrors.invoiceNumber && <p className="mt-1 text-sm text-red-600">{formErrors.invoiceNumber}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="purchaseOrderId" className="block text-sm font-medium text-gray-700 mb-2">
                      Purchase Order
                    </label>
                    <select
                      id="purchaseOrderId"
                      name="purchaseOrderId"
                      value={newInvoice.purchaseOrderId}
                      onChange={handleInputChange}
                      className={`input ${formErrors.purchaseOrderId ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select a purchase order</option>
                      {eligiblePOs.map(po => (
                        <option key={po.id} value={po.id}>{po.id} - ${po.total.toLocaleString()}</option>
                      ))}
                    </select>
                    {formErrors.purchaseOrderId && <p className="mt-1 text-sm text-red-600">{formErrors.purchaseOrderId}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                      Amount
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        id="amount"
                        name="amount"
                        type="number"
                        step="0.01"
                        value={newInvoice.amount}
                        onChange={handleInputChange}
                        className={`input pl-7 ${formErrors.amount ? 'border-red-300' : ''}`}
                        placeholder="0.00"
                      />
                    </div>
                    {formErrors.amount && <p className="mt-1 text-sm text-red-600">{formErrors.amount}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="taxAmount" className="block text-sm font-medium text-gray-700 mb-2">
                      Tax Amount
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        id="taxAmount"
                        name="taxAmount"
                        type="number"
                        step="0.01"
                        value={newInvoice.taxAmount}
                        onChange={handleInputChange}
                        className="input pl-7"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Due Date
                    </label>
                    <input
                      id="dueDate"
                      name="dueDate"
                      type="date"
                      value={newInvoice.dueDate}
                      onChange={handleInputChange}
                      className={`input ${formErrors.dueDate ? 'border-red-300' : ''}`}
                    />
                    {formErrors.dueDate && <p className="mt-1 text-sm text-red-600">{formErrors.dueDate}</p>}
                  </div>
                </div>
                
                {/* Line Items Preview */}
                {newInvoice.items && newInvoice.items.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Line Items</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {newInvoice.items.map((item, index) => (
                            <tr key={index}>
                              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-500">${item.unitPrice.toFixed(2)}</td>
                              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-500">${item.total.toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-gray-50">
                          <tr>
                            <td colSpan="3" className="px-3 py-2 text-sm font-medium text-gray-900 text-right">Subtotal:</td>
                            <td className="px-3 py-2 text-sm font-medium text-gray-900">${parseFloat(newInvoice.amount || 0).toFixed(2)}</td>
                          </tr>
                          <tr>
                            <td colSpan="3" className="px-3 py-2 text-sm font-medium text-gray-900 text-right">Tax:</td>
                            <td className="px-3 py-2 text-sm font-medium text-gray-900">${parseFloat(newInvoice.taxAmount || 0).toFixed(2)}</td>
                          </tr>
                          <tr>
                            <td colSpan="3" className="px-3 py-2 text-sm font-medium text-gray-900 text-right">Total:</td>
                            <td className="px-3 py-2 text-sm font-medium text-gray-900">${(parseFloat(newInvoice.amount || 0) + parseFloat(newInvoice.taxAmount || 0)).toFixed(2)}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Submitting...
                      </div>
                    ) : (
                      <>
                        <FileText className="w-4 h-4 mr-2" />
                        Submit Invoice
                      </>
                    )}
                  </button>
                </div>
              </form>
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
                  onClick={() => setShowInvoiceModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Invoice Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedInvoice.invoiceNumber}</h3>
                    <p className="text-sm text-gray-600">
                      Submitted: {new Date(selectedInvoice.receivedDate).toLocaleDateString()}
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
                        <span className="text-sm text-gray-600">Purchase Order:</span>
                        <span className="text-sm font-medium">{selectedInvoice.purchaseOrderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Due Date:</span>
                        <span className="text-sm font-medium">{selectedInvoice.dueDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Status:</span>
                        <span className={`text-sm font-medium ${
                          selectedInvoice.status === 'paid' ? 'text-green-600' :
                          selectedInvoice.status === 'approved' ? 'text-blue-600' :
                          selectedInvoice.status === 'rejected' ? 'text-red-600' :
                          'text-amber-600'
                        }`}>
                          {selectedInvoice.status.charAt(0).toUpperCase() + selectedInvoice.status.slice(1)}
                        </span>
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
                
                {/* Status Information */}
                {selectedInvoice.status === 'pending' && (
                  <div className="bg-amber-50 p-4 rounded-md">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Clock className="h-5 w-5 text-amber-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-amber-800">Pending Approval</h3>
                        <div className="mt-2 text-sm text-amber-700">
                          <p>This invoice is currently under review. You will be notified once it's approved.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedInvoice.status === 'approved' && (
                  <div className="bg-blue-50 p-4 rounded-md">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Approved for Payment</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <p>This invoice has been approved and is scheduled for payment.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedInvoice.status === 'paid' && (
                  <div className="bg-green-50 p-4 rounded-md">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800">Payment Complete</h3>
                        <div className="mt-2 text-sm text-green-700">
                          <p>This invoice has been paid on {new Date(selectedInvoice.paymentDate).toLocaleDateString()}.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedInvoice.status === 'rejected' && (
                  <div className="bg-red-50 p-4 rounded-md">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <XCircle className="h-5 w-5 text-red-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Invoice Rejected</h3>
                        <div className="mt-2 text-sm text-red-700">
                          <p>This invoice has been rejected. Please contact the procurement team for more information.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowInvoiceModal(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  
                  <button
                    onClick={() => {
                      // Download invoice logic would go here
                      setShowInvoiceModal(false);
                    }}
                    className="btn-primary"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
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

export default VendorInvoices;