import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  ShoppingCart, 
  Calendar,
  DollarSign,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  Package,
  FileText,
  Truck
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useProcurementStore } from '../../stores/procurementStore';

function VendorOrders() {
  const { user } = useAuthStore();
  const { purchaseOrders, updatePurchaseOrder } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Filter orders for this vendor
  const vendorOrders = purchaseOrders.filter(po => po.vendor === user.name || po.vendorId === user.vendorId);
  
  const filteredOrders = vendorOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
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
  
  const handleConfirmOrder = (orderId) => {
    setProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      updatePurchaseOrder(orderId, { status: 'confirmed' });
      setProcessing(false);
      setShowOrderModal(false);
    }, 1000);
  };
  
  const handleShipOrder = (orderId) => {
    setProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      updatePurchaseOrder(orderId, { status: 'shipped', shippedAt: new Date().toISOString() });
      setProcessing(false);
      setShowOrderModal(false);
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
          <h1 className="text-3xl font-bold text-gray-900">Purchase Orders</h1>
          <p className="text-gray-600 mt-2">View and manage orders from Landmark</p>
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
                placeholder="Search purchase orders..."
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
              <option value="confirmed">Confirmed</option>
              <option value="shipped">Shipped</option>
              <option value="received">Received</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <button className="btn-secondary">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </button>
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
        {filteredOrders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => {
              setSelectedOrder(order);
              setShowOrderModal(true);
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                  <span className={`status-badge ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span className="ml-1 capitalize">{order.status}</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Ordered: {new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span>${order.total.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Due: {order.deliveryDate}</span>
                  </div>
                  <div className="flex items-center">
                    <Package className="w-4 h-4 mr-2" />
                    <span>{order.items?.length || 0} items</span>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Payment Terms:</span> {order.paymentTerms}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button 
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedOrder(order);
                    setShowOrderModal(true);
                  }}
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredOrders.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No purchase orders found</h3>
          <p className="text-gray-600">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'You don\'t have any purchase orders yet'
            }
          </p>
        </motion.div>
      )}
      
      {/* Order Detail Modal */}
      {showOrderModal && selectedOrder && (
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
                  onClick={() => setShowOrderModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Order Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedOrder.id}</h3>
                    <p className="text-sm text-gray-600">
                      Created: {new Date(selectedOrder.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`status-badge ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="ml-1 capitalize">{selectedOrder.status}</span>
                  </span>
                </div>
                
                {/* Order Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Order Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">PO Number:</span>
                        <span className="text-sm font-medium">{selectedOrder.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Order Date:</span>
                        <span className="text-sm font-medium">{new Date(selectedOrder.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Delivery Date:</span>
                        <span className="text-sm font-medium">{selectedOrder.deliveryDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Payment Terms:</span>
                        <span className="text-sm font-medium">{selectedOrder.paymentTerms}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Shipping Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Shipping Address:</span>
                        <span className="text-sm font-medium">123 Business Ave, San Francisco, CA 94105</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Contact Person:</span>
                        <span className="text-sm font-medium">Sarah Wilson</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Contact Email:</span>
                        <span className="text-sm font-medium">sarah.wilson@landmark.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Contact Phone:</span>
                        <span className="text-sm font-medium">+1 (555) 123-4567</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Line Items */}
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
                        {selectedOrder.items?.map((item, index) => (
                          <tr key={index}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.unitPrice.toFixed(2)}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.total.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50">
                        <tr>
                          <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Total:</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">${selectedOrder.total.toFixed(2)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowOrderModal(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  
                  {selectedOrder.status === 'approved' && (
                    <button
                      onClick={() => handleConfirmOrder(selectedOrder.id)}
                      disabled={processing}
                      className="btn-primary"
                    >
                      {processing ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Confirm Order
                        </>
                      )}
                    </button>
                  )}
                  
                  {selectedOrder.status === 'confirmed' && (
                    <button
                      onClick={() => handleShipOrder(selectedOrder.id)}
                      disabled={processing}
                      className="btn-primary"
                    >
                      {processing ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        <>
                          <Truck className="w-4 h-4 mr-2" />
                          Mark as Shipped
                        </>
                      )}
                    </button>
                  )}
                  
                  {(selectedOrder.status === 'shipped' || selectedOrder.status === 'received') && (
                    <button
                      onClick={() => {
                        setShowOrderModal(false);
                        // Navigate to create invoice page
                      }}
                      className="btn-success"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Create Invoice
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default VendorOrders;