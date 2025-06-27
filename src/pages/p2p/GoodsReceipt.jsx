import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Package, 
  ShoppingCart, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Calendar, 
  Truck, 
  FileText,
  Eye,
  Download,
  Plus,
  BarChart3,
  Settings,
  Clock,
  X
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function GoodsReceipt() {
  const { purchaseOrders, updatePurchaseOrder } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [receipts, setReceipts] = useState([]);
  const [selectedPO, setSelectedPO] = useState(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receiptItems, setReceiptItems] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    // Initialize with mock receipt data
    const mockReceipts = purchaseOrders
      .filter(po => po.status === 'received' || po.status === 'shipped')
      .map(po => ({
        id: `GRN-${Date.now().toString().slice(-6)}-${po.id.slice(-3)}`,
        poId: po.id,
        vendor: po.vendor,
        receivedDate: po.status === 'received' ? new Date().toISOString() : null,
        status: po.status === 'received' ? 'completed' : 'pending',
        items: po.items.map(item => ({
          ...item,
          receivedQuantity: po.status === 'received' ? item.quantity : 0,
          inspectionStatus: po.status === 'received' ? 'passed' : 'pending'
        }))
      }));
    
    setReceipts(mockReceipts);
  }, [purchaseOrders]);

  // Filter POs that are shipped but not yet received
  const pendingPOs = purchaseOrders.filter(po => 
    po.status === 'shipped' && !receipts.some(r => r.poId === po.id && r.status === 'completed')
  );

  // Filter receipts based on search and status
  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.poId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || receipt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateReceipt = (po) => {
    setSelectedPO(po);
    setReceiptItems(po.items.map(item => ({
      ...item,
      receivedQuantity: item.quantity,
      inspectionStatus: 'passed',
      notes: ''
    })));
    setShowReceiptModal(true);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...receiptItems];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setReceiptItems(updatedItems);
  };

  const handleSubmitReceipt = () => {
    if (!selectedPO) return;
    
    setIsSubmitting(true);
    
    // Create new receipt
    const newReceipt = {
      id: `GRN-${Date.now().toString().slice(-6)}-${selectedPO.id.slice(-3)}`,
      poId: selectedPO.id,
      vendor: selectedPO.vendor,
      receivedDate: new Date().toISOString(),
      status: 'completed',
      items: receiptItems
    };
    
    // Update receipts
    setReceipts(prev => [newReceipt, ...prev.filter(r => r.poId !== selectedPO.id)]);
    
    // Update PO status
    updatePurchaseOrder(selectedPO.id, { 
      status: 'received',
      receivedAt: new Date().toISOString()
    });
    
    // Show success message and reset
    setTimeout(() => {
      setIsSubmitting(false);
      setShowReceiptModal(false);
      setShowSuccessMessage(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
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
          <h1 className="text-3xl font-bold text-gray-900">Goods Receipt</h1>
          <p className="text-gray-600 mt-2">Manage receipt and inspection of ordered goods</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-secondary">
            <Settings className="w-4 h-4 mr-2" />
            Receipt Settings
          </button>
          <button className="btn-primary">
            <BarChart3 className="w-4 h-4 mr-2" />
            Receipt Analytics
          </button>
        </div>
      </motion.div>

      {/* Success Message */}
      {showSuccessMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg"
        >
          <div className="flex">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            Goods receipt processed successfully!
          </div>
        </motion.div>
      )}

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
              placeholder="Search by PO number, vendor, or receipt ID..."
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
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="partial">Partial</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredReceipts.length} of {receipts.length} receipts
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

      {/* Pending Receipts Section */}
      {pendingPOs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Receipts</h2>
          <div className="space-y-4">
            {pendingPOs.map((po) => (
              <div 
                key={po.id} 
                className="bg-amber-50 p-4 rounded-lg border border-amber-200 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center">
                    <Truck className="w-5 h-5 text-amber-600 mr-2" />
                    <h3 className="font-medium text-gray-900">{po.id}</h3>
                    <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                      Shipped
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Vendor: {po.vendor} • Items: {po.items.length} • Value: ${po.total.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleCreateReceipt(po)}
                  className="btn-primary text-sm"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Process Receipt
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Receipts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-gray-900">Receipt History</h2>
        
        {filteredReceipts.map((receipt, index) => (
          <motion.div
            key={receipt.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{receipt.id}</h3>
                  <span className={`status-badge ${
                    receipt.status === 'completed' ? 'bg-green-100 text-green-800' :
                    receipt.status === 'partial' ? 'bg-amber-100 text-amber-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {receipt.status === 'completed' ? <CheckCircle className="w-4 h-4 mr-1" /> :
                     receipt.status === 'partial' ? <AlertTriangle className="w-4 h-4 mr-1" /> :
                     <Clock className="w-4 h-4 mr-1" />}
                    <span className="ml-1 capitalize">{receipt.status}</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    <span>PO: {receipt.poId}</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    <span>{receipt.vendor}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>
                      {receipt.receivedDate 
                        ? `Received: ${new Date(receipt.receivedDate).toLocaleDateString()}` 
                        : 'Not received yet'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Package className="w-4 h-4 mr-2" />
                    <span>{receipt.items?.length || 0} items</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredReceipts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {searchTerm || statusFilter !== 'all'
                ? 'No receipts found'
                : 'No receipts yet'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search criteria or filters to find the receipts you\'re looking for.'
                : 'Process your first goods receipt when shipments arrive.'
              }
            </p>
          </div>
        </motion.div>
      )}

      {/* Create Receipt Modal */}
      {showReceiptModal && selectedPO && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Process Goods Receipt</h2>
                <button
                  onClick={() => setShowReceiptModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* PO Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <ShoppingCart className="w-5 h-5 text-gray-500 mr-2" />
                    <h3 className="font-medium text-gray-900">Purchase Order: {selectedPO.id}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Vendor:</span>
                      <p className="font-medium text-gray-900">{selectedPO.vendor}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Order Date:</span>
                      <p className="font-medium text-gray-900">{new Date(selectedPO.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Expected Delivery:</span>
                      <p className="font-medium text-gray-900">{selectedPO.deliveryDate}</p>
                    </div>
                  </div>
                </div>
                
                {/* Receipt Items */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Receipt Items</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordered Qty</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Received Qty</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inspection</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {receiptItems.map((item, index) => (
                          <tr key={index}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="number"
                                min="0"
                                max={item.quantity}
                                value={item.receivedQuantity}
                                onChange={(e) => handleItemChange(index, 'receivedQuantity', parseInt(e.target.value))}
                                className="input w-20 text-sm"
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <select
                                value={item.inspectionStatus}
                                onChange={(e) => handleItemChange(index, 'inspectionStatus', e.target.value)}
                                className="input text-sm"
                              >
                                <option value="passed">Passed</option>
                                <option value="failed">Failed</option>
                                <option value="pending">Pending</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="text"
                                value={item.notes}
                                onChange={(e) => handleItemChange(index, 'notes', e.target.value)}
                                placeholder="Any issues or comments"
                                className="input text-sm"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                
                {/* Receipt Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Carrier/Shipping Company
                    </label>
                    <input
                      type="text"
                      className="input"
                      placeholder="e.g., FedEx, UPS, DHL"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tracking Number
                    </label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter tracking number"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Receipt Notes
                    </label>
                    <textarea
                      rows="3"
                      className="input"
                      placeholder="Any additional notes about this receipt"
                    ></textarea>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowReceiptModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitReceipt}
                    disabled={isSubmitting}
                    className="btn-primary"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Confirm Receipt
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

export default GoodsReceipt;