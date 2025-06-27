import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  X,
  Camera,
  Upload,
  Zap,
  Info,
  BarChart,
  Clipboard,
  Printer,
  ChevronDown,
  ChevronUp,
  Loader,
  MessageSquare
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function GoodsReceipt() {
  const { purchaseOrders, updatePurchaseOrder } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [receipts, setReceipts] = useState([]);
  const [selectedPO, setSelectedPO] = useState(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [receiptItems, setReceiptItems] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [receiptData, setReceiptData] = useState({
    carrier: '',
    trackingNumber: '',
    deliveryNotes: '',
    receivedBy: 'John Anderson',
    warehouseLocation: 'Main Warehouse',
    deliveryCondition: 'good',
    packageCount: 1,
    receiptDate: new Date().toISOString().split('T')[0],
    receiptTime: new Date().toTimeString().slice(0, 5)
  });
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [showDiscrepancyReport, setShowDiscrepancyReport] = useState(false);
  const [discrepancies, setDiscrepancies] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [photoUploads, setPhotoUploads] = useState([]);
  const fileInputRef = useRef(null);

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
        carrier: po.status === 'received' ? 'FedEx' : '',
        trackingNumber: po.status === 'received' ? 'TRK123456789' : '',
        receivedBy: po.status === 'received' ? 'John Anderson' : '',
        warehouseLocation: po.status === 'received' ? 'Main Warehouse' : '',
        packageCount: po.status === 'received' ? po.items.length : 0,
        deliveryCondition: po.status === 'received' ? 'good' : '',
        items: po.items.map(item => ({
          ...item,
          receivedQuantity: po.status === 'received' ? item.quantity : 0,
          inspectionStatus: po.status === 'received' ? 'passed' : 'pending',
          notes: ''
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
                         receipt.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || receipt.status === statusFilter;
    
    // Date filtering
    let matchesDate = true;
    if (dateFilter !== 'all' && receipt.receivedDate) {
      const receiptDate = new Date(receipt.receivedDate);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const lastWeek = new Date(today);
      lastWeek.setDate(lastWeek.getDate() - 7);
      const lastMonth = new Date(today);
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      
      if (dateFilter === 'today') {
        matchesDate = receiptDate.toDateString() === today.toDateString();
      } else if (dateFilter === 'yesterday') {
        matchesDate = receiptDate.toDateString() === yesterday.toDateString();
      } else if (dateFilter === 'lastWeek') {
        matchesDate = receiptDate >= lastWeek;
      } else if (dateFilter === 'lastMonth') {
        matchesDate = receiptDate >= lastMonth;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleCreateReceipt = (po) => {
    setSelectedPO(po);
    setReceiptItems(po.items.map(item => ({
      ...item,
      receivedQuantity: item.quantity,
      inspectionStatus: 'passed',
      notes: ''
    })));
    setReceiptData({
      carrier: '',
      trackingNumber: '',
      deliveryNotes: '',
      receivedBy: 'John Anderson',
      warehouseLocation: 'Main Warehouse',
      deliveryCondition: 'good',
      packageCount: po.items.length,
      receiptDate: new Date().toISOString().split('T')[0],
      receiptTime: new Date().toTimeString().slice(0, 5)
    });
    setPhotoUploads([]);
    setShowReceiptModal(true);
  };

  const handleViewReceipt = (receipt) => {
    setSelectedReceipt(receipt);
    setShowDetailModal(true);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...receiptItems];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setReceiptItems(updatedItems);
    
    // Check for discrepancies
    if (field === 'receivedQuantity' && value !== updatedItems[index].quantity) {
      checkForDiscrepancies(updatedItems);
    }
  };

  const handleReceiptDataChange = (field, value) => {
    setReceiptData(prev => ({ ...prev, [field]: value }));
  };

  const checkForDiscrepancies = (items) => {
    const newDiscrepancies = items
      .filter(item => item.receivedQuantity !== item.quantity || item.inspectionStatus === 'failed')
      .map(item => ({
        itemName: item.name,
        ordered: item.quantity,
        received: item.receivedQuantity,
        difference: item.quantity - item.receivedQuantity,
        inspectionStatus: item.inspectionStatus,
        notes: item.notes
      }));
    
    setDiscrepancies(newDiscrepancies);
    
    if (newDiscrepancies.length > 0 && !showDiscrepancyReport) {
      setShowDiscrepancyReport(true);
      
      // Trigger AI assistant with suggestions
      handleAIAssistance(newDiscrepancies);
    } else if (newDiscrepancies.length === 0) {
      setShowDiscrepancyReport(false);
    }
  };

  const handleAIAssistance = (discrepancies) => {
    setAiProcessing(true);
    setShowAIAssistant(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const suggestions = generateAISuggestions(discrepancies);
      setAiSuggestions(suggestions);
      setAiMessage("I've analyzed the discrepancies in your receipt. Here are my recommendations:");
      setAiProcessing(false);
    }, 1500);
  };

  const generateAISuggestions = (discrepancies) => {
    // In a real app, this would call an AI service
    // For demo, we'll generate contextual suggestions
    return discrepancies.map(d => {
      if (d.inspectionStatus === 'failed') {
        return {
          item: d.itemName,
          suggestion: "Document the quality issues with photos and initiate a return merchandise authorization (RMA).",
          action: "Create RMA Request"
        };
      } else if (d.difference > 0) {
        return {
          item: d.itemName,
          suggestion: `Follow up with vendor about the ${d.difference} missing units. Consider partial acceptance.`,
          action: "Contact Vendor"
        };
      } else if (d.difference < 0) {
        return {
          item: d.itemName,
          suggestion: "Received more than ordered. Verify if this is a substitution or error.",
          action: "Document Overage"
        };
      }
      return null;
    }).filter(Boolean);
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Process each file (in a real app, you'd upload these to a server)
    const newUploads = files.map(file => ({
      id: Date.now() + Math.random().toString(36).substring(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      preview: URL.createObjectURL(file),
      uploadDate: new Date().toISOString()
    }));
    
    setPhotoUploads(prev => [...prev, ...newUploads]);
  };

  const removePhoto = (id) => {
    setPhotoUploads(prev => prev.filter(photo => photo.id !== id));
  };

  const handleSubmitReceipt = () => {
    if (!selectedPO) return;
    
    setIsSubmitting(true);
    
    // Check if this is a partial receipt
    const isPartial = receiptItems.some(item => 
      item.receivedQuantity < item.quantity || item.inspectionStatus === 'failed'
    );
    
    // Create new receipt
    const newReceipt = {
      id: `GRN-${Date.now().toString().slice(-6)}-${selectedPO.id.slice(-3)}`,
      poId: selectedPO.id,
      vendor: selectedPO.vendor,
      receivedDate: new Date(`${receiptData.receiptDate}T${receiptData.receiptTime}`).toISOString(),
      status: isPartial ? 'partial' : 'completed',
      carrier: receiptData.carrier,
      trackingNumber: receiptData.trackingNumber,
      receivedBy: receiptData.receivedBy,
      warehouseLocation: receiptData.warehouseLocation,
      packageCount: receiptData.packageCount,
      deliveryCondition: receiptData.deliveryCondition,
      deliveryNotes: receiptData.deliveryNotes,
      photos: photoUploads,
      items: receiptItems,
      discrepancies: discrepancies.length > 0 ? discrepancies : null
    };
    
    // Update receipts
    setReceipts(prev => [newReceipt, ...prev.filter(r => r.poId !== selectedPO.id)]);
    
    // Update PO status
    updatePurchaseOrder(selectedPO.id, { 
      status: 'received',
      receivedAt: new Date().toISOString(),
      isPartialReceipt: isPartial
    });
    
    // Show success message and reset
    setTimeout(() => {
      setIsSubmitting(false);
      setShowReceiptModal(false);
      setShowSuccessMessage(true);
      setShowAIAssistant(false);
      setShowDiscrepancyReport(false);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    }, 1000);
  };

  const printReceipt = (receipt) => {
    // In a real app, this would open a print dialog with formatted receipt
    window.print();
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
          <button 
            onClick={() => setShowAIAssistant(prev => !prev)}
            className="btn-secondary"
          >
            <Zap className="w-4 h-4 mr-2" />
            AI Assistant
          </button>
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
      <AnimatePresence>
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
      </AnimatePresence>

      {/* AI Assistant */}
      <AnimatePresence>
        {showAIAssistant && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-blue-50 border border-blue-200 rounded-lg overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="bg-blue-600 p-1.5 rounded-lg mr-2">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-medium text-blue-800">Receipt AI Assistant</h3>
                </div>
                <button 
                  onClick={() => setShowAIAssistant(false)}
                  className="text-blue-400 hover:text-blue-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              {aiProcessing ? (
                <div className="flex items-center justify-center py-6">
                  <Loader className="h-6 w-6 text-blue-600 animate-spin mr-2" />
                  <p className="text-blue-700">Analyzing receipt data...</p>
                </div>
              ) : aiSuggestions.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-blue-700">{aiMessage}</p>
                  <div className="space-y-3 mt-2">
                    {aiSuggestions.map((suggestion, index) => (
                      <div key={index} className="bg-white p-3 rounded-lg border border-blue-200">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 mt-0.5">
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                          </div>
                          <div className="ml-2">
                            <p className="text-sm font-medium text-gray-900">{suggestion.item}</p>
                            <p className="text-sm text-gray-600">{suggestion.suggestion}</p>
                            <button className="mt-2 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded transition-colors">
                              {suggestion.action}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-blue-200">
                    <div className="flex">
                      <input 
                        type="text" 
                        placeholder="Ask a question about this receipt..."
                        className="input flex-1 text-sm"
                      />
                      <button className="btn-primary ml-2">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Ask
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-blue-700 mb-3">I can help you process receipts more efficiently. Here are some ways I can assist:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-lg border border-blue-200">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <AlertTriangle className="h-4 w-4 text-amber-500" />
                        </div>
                        <div className="ml-2">
                          <p className="text-sm font-medium text-gray-900">Discrepancy Detection</p>
                          <p className="text-sm text-gray-600">I'll automatically identify and help resolve quantity or quality issues.</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-blue-200">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <Clipboard className="h-4 w-4 text-blue-500" />
                        </div>
                        <div className="ml-2">
                          <p className="text-sm font-medium text-gray-900">Documentation Help</p>
                          <p className="text-sm text-gray-600">I can suggest what to document for compliance and audit purposes.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-2 border-t border-blue-200">
                    <div className="flex">
                      <input 
                        type="text" 
                        placeholder="Ask a question about goods receipt..."
                        className="input flex-1 text-sm"
                      />
                      <button className="btn-primary ml-2">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Ask
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              
              <div className="min-w-[140px]">
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Today</option>
                  <option value="yesterday">Yesterday</option>
                  <option value="lastWeek">Last 7 Days</option>
                  <option value="lastMonth">Last 30 Days</option>
                </select>
              </div>
              
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary text-sm"
              >
                <Filter className="w-4 h-4 mr-1" />
                More Filters
                {showFilters ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
              </button>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredReceipts.length} of {receipts.length} receipts
              </span>
              {(searchTerm || statusFilter !== 'all' || dateFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('all');
                    setDateFilter('all');
                  }}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
          
          {/* Advanced Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-4 border-t border-gray-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Warehouse Location
                    </label>
                    <select className="input">
                      <option value="">All Locations</option>
                      <option value="main">Main Warehouse</option>
                      <option value="east">East Wing</option>
                      <option value="west">West Wing</option>
                      <option value="distribution">Distribution Center</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Received By
                    </label>
                    <select className="input">
                      <option value="">All Staff</option>
                      <option value="john">John Anderson</option>
                      <option value="sarah">Sarah Wilson</option>
                      <option value="mike">Mike Chen</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Condition
                    </label>
                    <select className="input">
                      <option value="">All Conditions</option>
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="damaged">Damaged</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
                  <p className="text-sm text-gray-600">
                    Expected Delivery: {po.deliveryDate}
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
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Receipt History</h2>
          <div className="flex gap-2">
            <button className="btn-secondary text-sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </button>
            <button className="btn-secondary text-sm">
              <Printer className="w-4 h-4 mr-1" />
              Print
            </button>
          </div>
        </div>
        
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
                
                {receipt.trackingNumber && (
                  <div className="mt-2 text-sm text-gray-600">
                    <span className="font-medium">Carrier:</span> {receipt.carrier} • 
                    <span className="font-medium ml-2">Tracking:</span> {receipt.trackingNumber} •
                    <span className="font-medium ml-2">Received by:</span> {receipt.receivedBy}
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button 
                  onClick={() => handleViewReceipt(receipt)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => printReceipt(receipt)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Printer className="w-4 h-4" />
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
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all'
                ? 'No receipts found'
                : 'No receipts yet'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all'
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
            className="bg-white rounded-lg shadow-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto"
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
                
                {/* Receipt Details */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Receipt Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Receipt Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={receiptData.receiptDate}
                        onChange={(e) => handleReceiptDataChange('receiptDate', e.target.value)}
                        className="input"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Receipt Time <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        value={receiptData.receiptTime}
                        onChange={(e) => handleReceiptDataChange('receiptTime', e.target.value)}
                        className="input"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Received By <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={receiptData.receivedBy}
                        onChange={(e) => handleReceiptDataChange('receivedBy', e.target.value)}
                        className="input"
                        required
                      >
                        <option value="John Anderson">John Anderson</option>
                        <option value="Sarah Wilson">Sarah Wilson</option>
                        <option value="Mike Chen">Mike Chen</option>
                        <option value="Lisa Wang">Lisa Wang</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Carrier/Shipping Company <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={receiptData.carrier}
                        onChange={(e) => handleReceiptDataChange('carrier', e.target.value)}
                        className="input"
                        placeholder="e.g., FedEx, UPS, DHL"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tracking Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={receiptData.trackingNumber}
                        onChange={(e) => handleReceiptDataChange('trackingNumber', e.target.value)}
                        className="input"
                        placeholder="Enter tracking number"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Warehouse Location <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={receiptData.warehouseLocation}
                        onChange={(e) => handleReceiptDataChange('warehouseLocation', e.target.value)}
                        className="input"
                        required
                      >
                        <option value="Main Warehouse">Main Warehouse</option>
                        <option value="East Wing">East Wing</option>
                        <option value="West Wing">West Wing</option>
                        <option value="Distribution Center">Distribution Center</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Package Count <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={receiptData.packageCount}
                        onChange={(e) => handleReceiptDataChange('packageCount', parseInt(e.target.value))}
                        className="input"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Delivery Condition <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={receiptData.deliveryCondition}
                        onChange={(e) => handleReceiptDataChange('deliveryCondition', e.target.value)}
                        className="input"
                        required
                      >
                        <option value="excellent">Excellent</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="damaged">Damaged</option>
                      </select>
                    </div>
                    
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Delivery Notes
                      </label>
                      <textarea
                        rows="3"
                        value={receiptData.deliveryNotes}
                        onChange={(e) => handleReceiptDataChange('deliveryNotes', e.target.value)}
                        className="input"
                        placeholder="Any additional notes about this delivery"
                      ></textarea>
                    </div>
                  </div>
                </div>
                
                {/* Photo Documentation */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Photo Documentation</h3>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <div className="text-center">
                      <Camera className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="btn-secondary"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Photos
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhotoUpload}
                        />
                        <p className="mt-2 text-xs text-gray-500">
                          Upload photos of packages, damages, or other relevant documentation
                        </p>
                      </div>
                    </div>
                    
                    {photoUploads.length > 0 && (
                      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {photoUploads.map(photo => (
                          <div key={photo.id} className="relative group">
                            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                              <img 
                                src={photo.preview} 
                                alt="Uploaded" 
                                className="object-cover w-full h-32"
                              />
                              <button
                                onClick={() => removePhoto(photo.id)}
                                className="absolute top-1 right-1 bg-red-100 p-1 rounded-full text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="mt-1 text-xs truncate">{photo.name}</p>
                          </div>
                        ))}
                      </div>
                    )}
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
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Received Qty <span className="text-red-500">*</span></th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inspection <span className="text-red-500">*</span></th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {receiptItems.map((item, index) => (
                          <tr key={index} className={item.receivedQuantity !== item.quantity || item.inspectionStatus === 'failed' ? 'bg-amber-50' : ''}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="number"
                                min="0"
                                max={item.quantity * 2} // Allow for over-delivery
                                value={item.receivedQuantity}
                                onChange={(e) => handleItemChange(index, 'receivedQuantity', parseInt(e.target.value))}
                                className={`input w-20 text-sm ${item.receivedQuantity !== item.quantity ? 'border-amber-300' : ''}`}
                                required
                              />
                              {item.receivedQuantity !== item.quantity && (
                                <span className="ml-2 text-xs text-amber-600">
                                  {item.receivedQuantity < item.quantity ? 'Short' : 'Over'}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <select
                                value={item.inspectionStatus}
                                onChange={(e) => handleItemChange(index, 'inspectionStatus', e.target.value)}
                                className={`input text-sm ${item.inspectionStatus === 'failed' ? 'border-red-300 text-red-700' : ''}`}
                                required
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
                
                {/* Discrepancy Report */}
                <AnimatePresence>
                  {showDiscrepancyReport && discrepancies.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-amber-50 p-4 rounded-lg border border-amber-200"
                    >
                      <div className="flex items-center mb-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
                        <h3 className="font-medium text-amber-800">Discrepancy Report</h3>
                      </div>
                      
                      <div className="space-y-3">
                        {discrepancies.map((d, index) => (
                          <div key={index} className="bg-white p-3 rounded-lg border border-amber-200">
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-900">{d.itemName}</span>
                              <span className={`text-sm ${d.inspectionStatus === 'failed' ? 'text-red-600' : 'text-amber-600'}`}>
                                {d.inspectionStatus === 'failed' ? 'Quality Issue' : d.difference > 0 ? 'Short' : 'Over'}
                              </span>
                            </div>
                            <div className="mt-1 text-sm">
                              {d.inspectionStatus === 'failed' ? (
                                <p className="text-gray-600">Item failed inspection. See notes for details.</p>
                              ) : (
                                <p className="text-gray-600">
                                  Ordered: {d.ordered}, Received: {d.received}, 
                                  Difference: {d.difference > 0 ? '-' : '+'}{Math.abs(d.difference)}
                                </p>
                              )}
                              {d.notes && <p className="mt-1 text-gray-600">Notes: {d.notes}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-3 text-sm text-amber-700">
                        <p>This receipt will be marked as <strong>Partial</strong> due to the discrepancies noted above.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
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

      {/* Receipt Detail Modal */}
      {showDetailModal && selectedReceipt && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl font-semibold text-gray-900">Receipt Details</h2>
                  <span className={`ml-3 status-badge ${
                    selectedReceipt.status === 'completed' ? 'bg-green-100 text-green-800' :
                    selectedReceipt.status === 'partial' ? 'bg-amber-100 text-amber-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {selectedReceipt.status === 'completed' ? <CheckCircle className="w-4 h-4 mr-1" /> :
                     selectedReceipt.status === 'partial' ? <AlertTriangle className="w-4 h-4 mr-1" /> :
                     <Clock className="w-4 h-4 mr-1" />}
                    <span className="ml-1 capitalize">{selectedReceipt.status}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => printReceipt(selectedReceipt)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Printer className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-6">
                {/* Receipt Header */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3">Receipt Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Receipt ID:</span>
                          <p className="font-medium text-gray-900">{selectedReceipt.id}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">PO Number:</span>
                          <p className="font-medium text-gray-900">{selectedReceipt.poId}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Vendor:</span>
                          <p className="font-medium text-gray-900">{selectedReceipt.vendor}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Receipt Date:</span>
                          <p className="font-medium text-gray-900">
                            {selectedReceipt.receivedDate 
                              ? new Date(selectedReceipt.receivedDate).toLocaleDateString() 
                              : 'Pending'}
                          </p>
                        </div>
                        {selectedReceipt.carrier && (
                          <>
                            <div>
                              <span className="text-gray-500">Carrier:</span>
                              <p className="font-medium text-gray-900">{selectedReceipt.carrier}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Tracking Number:</span>
                              <p className="font-medium text-gray-900">{selectedReceipt.trackingNumber}</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3">Receipt Details</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {selectedReceipt.receivedBy && (
                          <>
                            <div>
                              <span className="text-gray-500">Received By:</span>
                              <p className="font-medium text-gray-900">{selectedReceipt.receivedBy}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Warehouse:</span>
                              <p className="font-medium text-gray-900">{selectedReceipt.warehouseLocation || 'Main Warehouse'}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Package Count:</span>
                              <p className="font-medium text-gray-900">{selectedReceipt.packageCount || selectedReceipt.items.length}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Condition:</span>
                              <p className="font-medium text-gray-900 capitalize">{selectedReceipt.deliveryCondition || 'Good'}</p>
                            </div>
                          </>
                        )}
                      </div>
                      
                      {selectedReceipt.deliveryNotes && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <span className="text-gray-500">Notes:</span>
                          <p className="mt-1 text-gray-900">{selectedReceipt.deliveryNotes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Receipt Items */}
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Receipt Items</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordered</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Received</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variance</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inspection</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {selectedReceipt.items.map((item, index) => (
                          <tr key={index} className={item.receivedQuantity !== item.quantity || item.inspectionStatus === 'failed' ? 'bg-amber-50' : ''}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.receivedQuantity}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm">
                              {item.receivedQuantity !== item.quantity && (
                                <span className={item.receivedQuantity < item.quantity ? 'text-red-600' : 'text-blue-600'}>
                                  {item.receivedQuantity < item.quantity ? '-' : '+'}
                                  {Math.abs(item.receivedQuantity - item.quantity)}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                item.inspectionStatus === 'passed' ? 'bg-green-100 text-green-800' :
                                item.inspectionStatus === 'failed' ? 'bg-red-100 text-red-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {item.inspectionStatus}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                              {item.notes || '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                
                {/* Photos */}
                {selectedReceipt.photos && selectedReceipt.photos.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3">Documentation Photos</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {selectedReceipt.photos.map(photo => (
                        <div key={photo.id} className="relative group">
                          <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                            <img 
                              src={photo.preview} 
                              alt="Documentation" 
                              className="object-cover w-full h-32"
                            />
                          </div>
                          <p className="mt-1 text-xs truncate">{photo.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Discrepancies */}
                {selectedReceipt.discrepancies && selectedReceipt.discrepancies.length > 0 && (
                  <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                    <div className="flex items-center mb-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
                      <h3 className="font-medium text-amber-800">Discrepancy Report</h3>
                    </div>
                    
                    <div className="space-y-3">
                      {selectedReceipt.discrepancies.map((d, index) => (
                        <div key={index} className="bg-white p-3 rounded-lg border border-amber-200">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-900">{d.itemName}</span>
                            <span className={`text-sm ${d.inspectionStatus === 'failed' ? 'text-red-600' : 'text-amber-600'}`}>
                              {d.inspectionStatus === 'failed' ? 'Quality Issue' : d.difference > 0 ? 'Short' : 'Over'}
                            </span>
                          </div>
                          <div className="mt-1 text-sm">
                            {d.inspectionStatus === 'failed' ? (
                              <p className="text-gray-600">Item failed inspection. See notes for details.</p>
                            ) : (
                              <p className="text-gray-600">
                                Ordered: {d.ordered}, Received: {d.received}, 
                                Difference: {d.difference > 0 ? '-' : '+'}{Math.abs(d.difference)}
                              </p>
                            )}
                            {d.notes && <p className="mt-1 text-gray-600">Notes: {d.notes}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => printReceipt(selectedReceipt)}
                    className="btn-primary"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print Receipt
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