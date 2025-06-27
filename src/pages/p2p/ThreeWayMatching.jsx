import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Search, 
  Filter, 
  FileText, 
  ShoppingCart, 
  Package, 
  DollarSign,
  Eye,
  ArrowRight,
  Clock,
  Zap,
  Download,
  BarChart3,
  Settings
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function ThreeWayMatching() {
  const { purchaseOrders, invoices } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [matchingItems, setMatchingItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [matchingStats, setMatchingStats] = useState({
    total: 0,
    matched: 0,
    exceptions: 0,
    pending: 0,
    autoMatched: 0
  });

  useEffect(() => {
    // Simulate API call to get matching data
    setTimeout(() => {
      generateMatchingData();
      setIsLoading(false);
    }, 1000);
  }, [purchaseOrders, invoices]);

  const generateMatchingData = () => {
    // Create matching items from POs and invoices
    const items = [];
    
    // For each invoice, try to find a matching PO
    invoices.forEach(invoice => {
      const matchingPO = purchaseOrders.find(po => po.id === invoice.purchaseOrderId);
      
      if (matchingPO) {
        // Simulate receipt data
        const receiptDate = new Date(matchingPO.createdAt);
        receiptDate.setDate(receiptDate.getDate() + Math.floor(Math.random() * 10) + 1);
        
        // Determine matching status
        let matchStatus = 'matched';
        let exceptions = [];
        
        // Check for price discrepancies
        if (Math.abs(invoice.totalAmount - matchingPO.total) > 0.01) {
          matchStatus = 'exception';
          exceptions.push({
            type: 'price_mismatch',
            description: 'Invoice total does not match PO total',
            poValue: matchingPO.total,
            invoiceValue: invoice.totalAmount,
            difference: invoice.totalAmount - matchingPO.total
          });
        }
        
        // Check for quantity discrepancies (simplified)
        const hasQuantityIssue = Math.random() < 0.2; // 20% chance of quantity issue
        if (hasQuantityIssue) {
          matchStatus = 'exception';
          exceptions.push({
            type: 'quantity_mismatch',
            description: 'Received quantity does not match ordered quantity',
            item: matchingPO.items[0].name,
            orderedQty: matchingPO.items[0].quantity,
            receivedQty: matchingPO.items[0].quantity - 1
          });
        }
        
        // Some invoices are still pending
        if (invoice.status === 'pending' && Math.random() < 0.3) {
          matchStatus = 'pending';
          exceptions = [];
        }
        
        items.push({
          id: `MATCH-${invoice.id}`,
          poNumber: matchingPO.id,
          invoiceNumber: invoice.invoiceNumber,
          receiptNumber: `GRN-${Date.now().toString().slice(-6)}`,
          vendor: invoice.vendor,
          poDate: new Date(matchingPO.createdAt).toLocaleDateString(),
          receiptDate: receiptDate.toLocaleDateString(),
          invoiceDate: new Date(invoice.receivedDate).toLocaleDateString(),
          poAmount: matchingPO.total,
          invoiceAmount: invoice.totalAmount,
          status: matchStatus,
          exceptions: exceptions,
          autoMatched: Math.random() < 0.7, // 70% are auto-matched
          po: matchingPO,
          invoice: invoice
        });
      }
    });
    
    // Calculate stats
    const total = items.length;
    const matched = items.filter(item => item.status === 'matched').length;
    const exceptions = items.filter(item => item.status === 'exception').length;
    const pending = items.filter(item => item.status === 'pending').length;
    const autoMatched = items.filter(item => item.autoMatched).length;
    
    setMatchingStats({
      total,
      matched,
      exceptions,
      pending,
      autoMatched,
      autoMatchRate: total > 0 ? Math.round((autoMatched / total) * 100) : 0
    });
    
    setMatchingItems(items);
  };

  const filteredItems = matchingItems.filter(item => {
    const matchesSearch = 
      item.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'matched':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Matched
          </span>
        );
      case 'exception':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Exception
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </span>
        );
      default:
        return null;
    }
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowDetailModal(true);
  };

  const handleResolveException = () => {
    // Simulate resolving the exception
    if (selectedItem) {
      const updatedItems = matchingItems.map(item => 
        item.id === selectedItem.id ? { ...item, status: 'matched', exceptions: [] } : item
      );
      
      setMatchingItems(updatedItems);
      
      // Update stats
      setMatchingStats(prev => ({
        ...prev,
        matched: prev.matched + 1,
        exceptions: prev.exceptions - 1
      }));
      
      setShowDetailModal(false);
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
          <h1 className="text-3xl font-bold text-gray-900">3-Way Matching</h1>
          <p className="text-gray-600 mt-2">Automated PO-Receipt-Invoice matching with exception handling</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-secondary">
            <Settings className="w-4 h-4 mr-2" />
            Matching Rules
          </button>
          <button className="btn-primary">
            <BarChart3 className="w-4 h-4 mr-2" />
            Matching Analytics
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
              <p className="text-sm font-medium text-gray-500">Total Documents</p>
              <p className="text-2xl font-bold text-gray-900">{matchingStats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Matched</p>
              <p className="text-2xl font-bold text-green-600">{matchingStats.matched}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Exceptions</p>
              <p className="text-2xl font-bold text-red-600">{matchingStats.exceptions}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending</p>
              <p className="text-2xl font-bold text-amber-600">{matchingStats.pending}</p>
            </div>
            <div className="p-3 bg-amber-100 rounded-full">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Auto-Match Rate</p>
              <p className="text-2xl font-bold text-purple-600">{matchingStats.autoMatchRate}%</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search and Filters Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by PO number, invoice number, or vendor name..."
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
                  <option value="matched">Matched</option>
                  <option value="exception">Exceptions</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredItems.length} of {matchingItems.length} matching items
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

      {/* Matching Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
      >
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600">Loading matching data...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="p-16 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {searchTerm || statusFilter !== 'all'
                  ? 'No matching items found'
                  : 'No documents to match'
                }
              </h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || statusFilter !== 'all'
                  ? 'Try adjusting your search criteria or filters to find the matching documents you\'re looking for.'
                  : 'Purchase orders, receipts, and invoices will appear here for automated 3-way matching when available.'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <div className="text-sm text-gray-500">
                  Ensure you have purchase orders, receipts, and invoices in the system to enable matching.
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    PO Number
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Receipt
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Auto-Matched
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.vendor}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.poNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.receiptNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.invoiceNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${item.invoiceAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.autoMatched ? (
                        <span className="inline-flex items-center text-green-600">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-gray-500">
                          <XCircle className="w-4 h-4 mr-1" />
                          No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleViewDetails(item)}
                        className="text-primary-600 hover:text-primary-900 mr-3"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {}}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        <Download className="w-4 h-4" />
                      </button>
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
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">3-Way Match Details</h2>
                  {getStatusBadge(selectedItem.status)}
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* PO Details */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <ShoppingCart className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-medium text-blue-800">Purchase Order</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-700">PO Number:</span>
                      <span className="text-sm font-medium text-blue-900">{selectedItem.poNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-700">Date:</span>
                      <span className="text-sm font-medium text-blue-900">{selectedItem.poDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-700">Amount:</span>
                      <span className="text-sm font-medium text-blue-900">${selectedItem.poAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-700">Vendor:</span>
                      <span className="text-sm font-medium text-blue-900">{selectedItem.vendor}</span>
                    </div>
                  </div>
                </div>
                
                {/* Receipt Details */}
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Package className="w-5 h-5 text-green-600 mr-2" />
                    <h3 className="text-lg font-medium text-green-800">Goods Receipt</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Receipt Number:</span>
                      <span className="text-sm font-medium text-green-900">{selectedItem.receiptNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Date:</span>
                      <span className="text-sm font-medium text-green-900">{selectedItem.receiptDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Received By:</span>
                      <span className="text-sm font-medium text-green-900">Warehouse Team</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-green-700">Status:</span>
                      <span className="text-sm font-medium text-green-900">Complete</span>
                    </div>
                  </div>
                </div>
                
                {/* Invoice Details */}
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <FileText className="w-5 h-5 text-purple-600 mr-2" />
                    <h3 className="text-lg font-medium text-purple-800">Invoice</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-purple-700">Invoice Number:</span>
                      <span className="text-sm font-medium text-purple-900">{selectedItem.invoiceNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-purple-700">Date:</span>
                      <span className="text-sm font-medium text-purple-900">{selectedItem.invoiceDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-purple-700">Amount:</span>
                      <span className="text-sm font-medium text-purple-900">${selectedItem.invoiceAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-purple-700">Status:</span>
                      <span className="text-sm font-medium text-purple-900">{selectedItem.invoice.status}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Matching Results */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Matching Results</h3>
                
                <div className="space-y-4">
                  {/* PO to Invoice Amount */}
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">PO Amount vs Invoice Amount</span>
                      {Math.abs(selectedItem.poAmount - selectedItem.invoiceAmount) < 0.01 ? (
                        <span className="text-sm text-green-600 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Match
                        </span>
                      ) : (
                        <span className="text-sm text-red-600 flex items-center">
                          <XCircle className="w-4 h-4 mr-1" />
                          Mismatch
                        </span>
                      )}
                    </div>
                    <div className="flex items-center">
                      <div className="w-1/3 text-right pr-4">
                        <span className="text-sm font-medium">${selectedItem.poAmount.toLocaleString()}</span>
                      </div>
                      <div className="w-1/3 flex justify-center">
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <div className="w-1/3 pl-4">
                        <span className="text-sm font-medium">${selectedItem.invoiceAmount.toLocaleString()}</span>
                      </div>
                    </div>
                    {Math.abs(selectedItem.poAmount - selectedItem.invoiceAmount) >= 0.01 && (
                      <div className="mt-1 text-xs text-red-600">
                        Difference: ${Math.abs(selectedItem.poAmount - selectedItem.invoiceAmount).toLocaleString()}
                      </div>
                    )}
                  </div>
                  
                  {/* Quantity Matching */}
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Ordered Quantity vs Received Quantity</span>
                      {selectedItem.exceptions.some(e => e.type === 'quantity_mismatch') ? (
                        <span className="text-sm text-red-600 flex items-center">
                          <XCircle className="w-4 h-4 mr-1" />
                          Mismatch
                        </span>
                      ) : (
                        <span className="text-sm text-green-600 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Match
                        </span>
                      )}
                    </div>
                    {selectedItem.exceptions.some(e => e.type === 'quantity_mismatch') ? (
                      <div className="bg-red-50 p-3 rounded-md">
                        <p className="text-sm text-red-700">
                          {selectedItem.exceptions.find(e => e.type === 'quantity_mismatch').description}
                        </p>
                        <div className="mt-2 flex items-center">
                          <div className="w-1/3 text-right pr-4">
                            <span className="text-sm font-medium">
                              {selectedItem.exceptions.find(e => e.type === 'quantity_mismatch').orderedQty} units
                            </span>
                          </div>
                          <div className="w-1/3 flex justify-center">
                            <ArrowRight className="w-5 h-5 text-gray-400" />
                          </div>
                          <div className="w-1/3 pl-4">
                            <span className="text-sm font-medium">
                              {selectedItem.exceptions.find(e => e.type === 'quantity_mismatch').receivedQty} units
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-green-50 p-3 rounded-md">
                        <p className="text-sm text-green-700">All item quantities match between PO, receipt, and invoice.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Exception Details */}
              {selectedItem.status === 'exception' && (
                <div className="bg-red-50 p-4 rounded-lg mb-6">
                  <div className="flex items-center mb-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                    <h3 className="text-lg font-medium text-red-800">Exception Details</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {selectedItem.exceptions.map((exception, index) => (
                      <div key={index} className="bg-white p-3 rounded-md border border-red-200">
                        <p className="text-sm font-medium text-red-700">{exception.description}</p>
                        <div className="mt-2 text-sm text-gray-600">
                          {exception.type === 'price_mismatch' && (
                            <div className="flex justify-between">
                              <span>PO Amount: ${exception.poValue.toLocaleString()}</span>
                              <span>Invoice Amount: ${exception.invoiceValue.toLocaleString()}</span>
                              <span className="font-medium">Difference: ${Math.abs(exception.difference).toLocaleString()}</span>
                            </div>
                          )}
                          {exception.type === 'quantity_mismatch' && (
                            <div className="flex justify-between">
                              <span>Item: {exception.item}</span>
                              <span>Ordered: {exception.orderedQty}</span>
                              <span>Received: {exception.receivedQty}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-sm text-red-700">
                      These exceptions require manual review and resolution before the invoice can be processed for payment.
                    </p>
                  </div>
                </div>
              )}
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="btn-secondary"
                >
                  Close
                </button>
                
                {selectedItem.status === 'exception' && (
                  <button
                    onClick={handleResolveException}
                    className="btn-primary"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Resolve Exception
                  </button>
                )}
                
                {selectedItem.status === 'matched' && (
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="btn-success"
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Process Payment
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default ThreeWayMatching;