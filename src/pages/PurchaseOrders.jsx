import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  ShoppingCart, 
  Calendar,
  User,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  Package,
  FileText,
  Download,
  X
} from 'lucide-react';
import { useProcurementStore } from '../stores/procurementStore';

function PurchaseOrders() {
  const { purchaseOrders, vendors, addPurchaseOrder, updatePurchaseOrder, deletePurchaseOrder, exportData } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPO, setSelectedPO] = useState(null);
  const [showPOModal, setShowPOModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  // New PO form state
  const [newPO, setNewPO] = useState({
    vendor: '',
    vendorId: '',
    total: '',
    paymentTerms: 'Net 30',
    deliveryDate: '',
    items: [{ name: '', quantity: 1, unitPrice: 0, total: 0 }]
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredPurchaseOrders = purchaseOrders.filter(po => {
    const matchesSearch = po.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         po.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || po.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'received': return <Package className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <ShoppingCart className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'status-approved';
      case 'pending': return 'status-pending';
      case 'received': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'status-rejected';
      default: return 'status-draft';
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPO(prev => ({ ...prev, [name]: value }));
    
    // If vendor is selected, set vendorId and payment terms
    if (name === 'vendor') {
      const selectedVendor = vendors.find(v => v.name === value);
      setNewPO(prev => ({ 
        ...prev, 
        vendor: value,
        vendorId: selectedVendor ? selectedVendor.id : '',
        paymentTerms: selectedVendor ? selectedVendor.paymentTerms : 'Net 30'
      }));
    }
    
    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...newPO.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    // Calculate total for this item
    if (field === 'quantity' || field === 'unitPrice') {
      const quantity = field === 'quantity' ? parseFloat(value) || 0 : updatedItems[index].quantity;
      const unitPrice = field === 'unitPrice' ? parseFloat(value) || 0 : updatedItems[index].unitPrice;
      updatedItems[index].total = quantity * unitPrice;
    }
    
    setNewPO(prev => ({ ...prev, items: updatedItems }));
  };

  const addItem = () => {
    setNewPO(prev => ({
      ...prev,
      items: [...prev.items, { name: '', quantity: 1, unitPrice: 0, total: 0 }]
    }));
  };

  const removeItem = (index) => {
    if (newPO.items.length > 1) {
      setNewPO(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  const calculateTotal = () => {
    return newPO.items.reduce((sum, item) => sum + (item.total || 0), 0);
  };

  const validateForm = () => {
    const errors = {};
    
    if (!newPO.vendor) errors.vendor = 'Vendor is required';
    if (!newPO.deliveryDate) errors.deliveryDate = 'Delivery date is required';
    
    // Validate items
    const hasValidItems = newPO.items.some(item => 
      item.name.trim() && item.quantity > 0 && item.unitPrice > 0
    );
    if (!hasValidItems) {
      errors.items = 'At least one valid item is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    const totalAmount = calculateTotal();
    
    const poData = {
      ...newPO,
      total: totalAmount,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    // Simulate API call
    setTimeout(() => {
      addPurchaseOrder(poData);
      setIsSubmitting(false);
      setShowCreateModal(false);
      
      // Reset form
      setNewPO({
        vendor: '',
        vendorId: '',
        total: '',
        paymentTerms: 'Net 30',
        deliveryDate: '',
        items: [{ name: '', quantity: 1, unitPrice: 0, total: 0 }]
      });
      setFormErrors({});
    }, 1000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this purchase order?')) {
      deletePurchaseOrder(id);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      exportData('purchaseOrders', 'csv');
      setTimeout(() => setIsExporting(false), 1000);
    } catch (error) {
      console.error('Export failed:', error);
      setIsExporting(false);
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Purchase Orders</h1>
          <p className="text-gray-600 mt-2">Manage purchase orders and vendor relationships</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="btn-secondary"
          >
            {isExporting ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export
              </>
            )}
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Purchase Order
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
              placeholder="Search purchase orders by ID, vendor, or requisition..."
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
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="received">Received</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredPurchaseOrders.length} of {purchaseOrders.length} purchase orders
              </span>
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
              <button className="btn-secondary">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Purchase Orders List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredPurchaseOrders.map((po, index) => (
          <motion.div
            key={po.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{po.id}</h3>
                  <span className={`status-badge ${getStatusColor(po.status)}`}>
                    {getStatusIcon(po.status)}
                    <span className="ml-1 capitalize">{po.status}</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>{po.vendor}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span>${po.total.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Due: {po.deliveryDate}</span>
                  </div>
                  <div className="flex items-center">
                    <Package className="w-4 h-4 mr-2" />
                    <span>{po.items?.length || 0} items</span>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Payment Terms:</span> {po.paymentTerms}
                    {po.requisitionId && (
                      <>
                        <span className="font-medium ml-4">From Requisition:</span> {po.requisitionId}
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button 
                  onClick={() => {
                    setSelectedPO(po);
                    setShowPOModal(true);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDelete(po.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Enhanced Empty State */}
      {filteredPurchaseOrders.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {searchTerm || statusFilter !== 'all'
                ? 'No purchase orders found'
                : 'No purchase orders yet'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search criteria or filters to find the purchase orders you\'re looking for.'
                : 'Get started by creating your first purchase order or converting an approved requisition.'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <button 
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Purchase Order
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Create PO Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Purchase Order</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="vendor" className="block text-sm font-medium text-gray-700 mb-2">
                      Vendor
                    </label>
                    <select
                      id="vendor"
                      name="vendor"
                      value={newPO.vendor}
                      onChange={handleInputChange}
                      className={`input ${formErrors.vendor ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select Vendor</option>
                      {vendors.filter(v => v.status === 'active').map(vendor => (
                        <option key={vendor.id} value={vendor.name}>{vendor.name}</option>
                      ))}
                    </select>
                    {formErrors.vendor && <p className="mt-1 text-sm text-red-600">{formErrors.vendor}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="paymentTerms" className="block text-sm font-medium text-gray-700 mb-2">
                      Payment Terms
                    </label>
                    <select
                      id="paymentTerms"
                      name="paymentTerms"
                      value={newPO.paymentTerms}
                      onChange={handleInputChange}
                      className="input"
                    >
                      <option value="Net 15">Net 15</option>
                      <option value="Net 30">Net 30</option>
                      <option value="Net 45">Net 45</option>
                      <option value="Net 60">Net 60</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Date
                    </label>
                    <input
                      id="deliveryDate"
                      name="deliveryDate"
                      type="date"
                      value={newPO.deliveryDate}
                      onChange={handleInputChange}
                      className={`input ${formErrors.deliveryDate ? 'border-red-300' : ''}`}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {formErrors.deliveryDate && <p className="mt-1 text-sm text-red-600">{formErrors.deliveryDate}</p>}
                  </div>
                </div>
                
                {/* Items */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Items</h3>
                    <button
                      type="button"
                      onClick={addItem}
                      className="btn-secondary text-sm"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Item
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {newPO.items.map((item, index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Item Name
                          </label>
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                            className="input"
                            placeholder="Item description"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Quantity
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                            className="input"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Unit Price ($)
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                            className="input"
                          />
                        </div>
                        
                        <div className="flex items-end">
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Total ($)
                            </label>
                            <input
                              type="text"
                              value={item.total.toFixed(2)}
                              readOnly
                              className="input bg-gray-100"
                            />
                          </div>
                          {newPO.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="ml-2 p-2 text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {formErrors.items && <p className="mt-2 text-sm text-red-600">{formErrors.items}</p>}
                  
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium text-gray-900">Total Amount:</span>
                      <span className="text-xl font-bold text-blue-600">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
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
                        Creating...
                      </div>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Create Purchase Order
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}

      {/* PO Detail Modal */}
      {showPOModal && selectedPO && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Purchase Order Details</h2>
                <button
                  onClick={() => setShowPOModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedPO.id}</h3>
                    <p className="text-sm text-gray-600">Created: {new Date(selectedPO.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`status-badge ${getStatusColor(selectedPO.status)}`}>
                    {getStatusIcon(selectedPO.status)}
                    <span className="ml-1 capitalize">{selectedPO.status}</span>
                  </span>
                </div>
                
                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Vendor Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Vendor:</span>
                        <span className="text-sm font-medium">{selectedPO.vendor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Payment Terms:</span>
                        <span className="text-sm font-medium">{selectedPO.paymentTerms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Delivery Date:</span>
                        <span className="text-sm font-medium">{selectedPO.deliveryDate}</span>
                      </div>
                      {selectedPO.requisitionId && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">From Requisition:</span>
                          <span className="text-sm font-medium">{selectedPO.requisitionId}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Order Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Amount:</span>
                        <span className="text-sm font-medium">${selectedPO.total.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Items Count:</span>
                        <span className="text-sm font-medium">{selectedPO.items?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Created:</span>
                        <span className="text-sm font-medium">{new Date(selectedPO.createdAt).toLocaleDateString()}</span>
                      </div>
                      {selectedPO.approvedAt && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Approved:</span>
                          <span className="text-sm font-medium">{new Date(selectedPO.approvedAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Items */}
                {selectedPO.items && selectedPO.items.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Order Items</h4>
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
                          {selectedPO.items.map((item, index) => (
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
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowPOModal(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      exportData('purchaseOrders', 'json');
                      setShowPOModal(false);
                    }}
                    className="btn-primary"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export Details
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

export default PurchaseOrders;