import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  Search, 
  Filter, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Camera, 
  Upload, 
  Download, 
  Truck, 
  Clipboard, 
  FileText, 
  BarChart2, 
  ShoppingCart, 
  Eye, 
  Edit, 
  Trash2, 
  MessageSquare, 
  Zap, 
  ChevronDown, 
  ChevronUp, 
  X, 
  Save, 
  Clock, 
  User, 
  MapPin, 
  Plus, 
  ArrowRight, 
  RefreshCw,
  Printer,
  Send,
  Bot
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function GoodsReceipt() {
  const { purchaseOrders, updatePurchaseOrder } = useProcurementStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [warehouseFilter, setWarehouseFilter] = useState('all');
  const [receiverFilter, setReceiverFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  
  const [receipts, setReceipts] = useState([]);
  const [selectedPO, setSelectedPO] = useState(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receiptData, setReceiptData] = useState({
    poId: '',
    receiptDate: new Date().toISOString().split('T')[0],
    receiptTime: new Date().toTimeString().slice(0, 5),
    receivedBy: '',
    warehouseLocation: '',
    carrierName: '',
    trackingNumber: '',
    packageCount: 1,
    deliveryCondition: 'good',
    notes: '',
    items: []
  });
  
  const [photos, setPhotos] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponses, setAiResponses] = useState([]);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [showDiscrepancyReport, setShowDiscrepancyReport] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [showReceiptDetails, setShowReceiptDetails] = useState(false);
  
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  
  // Warehouse locations
  const warehouseLocations = [
    'Main Warehouse - San Francisco',
    'Distribution Center - Chicago',
    'East Coast Facility - New York',
    'West Coast Facility - Los Angeles',
    'Central Warehouse - Dallas'
  ];
  
  // Receiver personnel
  const receiverPersonnel = [
    'James Wilson',
    'Maria Rodriguez',
    'David Chen',
    'Sarah Johnson',
    'Michael Brown'
  ];
  
  // Mock receipt data
  useEffect(() => {
    // Generate mock receipts based on purchase orders
    const mockReceipts = purchaseOrders
      .filter(po => po.status === 'approved' || po.status === 'shipped' || po.status === 'received')
      .map(po => {
        // Determine if this PO has been received
        const isReceived = po.status === 'received';
        
        // Generate receipt date - either actual or expected
        const receiptDate = isReceived 
          ? new Date(po.receivedAt || new Date()) 
          : new Date(new Date(po.createdAt).getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000);
        
        // Generate random discrepancies for some receipts
        const hasDiscrepancies = Math.random() > 0.7;
        const discrepancies = hasDiscrepancies ? {
          quantityIssues: Math.random() > 0.5,
          qualityIssues: Math.random() > 0.5,
          packagingIssues: Math.random() > 0.7,
          documentationIssues: Math.random() > 0.8
        } : null;
        
        // Generate receipt items based on PO items
        const items = po.items.map(item => ({
          ...item,
          receivedQuantity: discrepancies?.quantityIssues 
            ? Math.floor(item.quantity * (0.8 + Math.random() * 0.3)) 
            : item.quantity,
          qualityCheck: discrepancies?.qualityIssues 
            ? (Math.random() > 0.3 ? 'passed' : 'failed') 
            : 'passed',
          notes: discrepancies?.qualityIssues && Math.random() > 0.5 
            ? 'Some items damaged during shipping' 
            : ''
        }));
        
        return {
          id: `GRN-${po.id.split('-')[1]}`,
          poId: po.id,
          vendor: po.vendor,
          receiptDate: receiptDate.toISOString(),
          receivedBy: receiverPersonnel[Math.floor(Math.random() * receiverPersonnel.length)],
          warehouseLocation: warehouseLocations[Math.floor(Math.random() * warehouseLocations.length)],
          status: isReceived ? 'completed' : 'pending',
          carrierName: ['FedEx', 'UPS', 'DHL', 'USPS', 'Landmark Logistics'][Math.floor(Math.random() * 5)],
          trackingNumber: `TRK${Math.floor(Math.random() * 1000000)}`,
          packageCount: Math.floor(Math.random() * 5) + 1,
          deliveryCondition: hasDiscrepancies?.packagingIssues ? 'damaged' : 'good',
          notes: hasDiscrepancies?.documentationIssues 
            ? 'Missing packing slip. Contacted vendor for documentation.' 
            : '',
          items,
          hasDiscrepancies,
          photos: []
        };
      });
    
    setReceipts(mockReceipts);
  }, [purchaseOrders]);
  
  // Filter receipts
  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = 
      receipt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receipt.poId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receipt.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receipt.receivedBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || receipt.status === statusFilter;
    
    // Date filtering
    let matchesDate = true;
    const receiptDate = new Date(receipt.receiptDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);
    
    const lastMonthStart = new Date(today);
    lastMonthStart.setDate(lastMonthStart.getDate() - 30);
    
    if (dateFilter === 'today') {
      matchesDate = receiptDate >= today;
    } else if (dateFilter === 'yesterday') {
      matchesDate = receiptDate >= yesterday && receiptDate < today;
    } else if (dateFilter === 'last7days') {
      matchesDate = receiptDate >= lastWeekStart;
    } else if (dateFilter === 'last30days') {
      matchesDate = receiptDate >= lastMonthStart;
    }
    
    // Warehouse filtering
    const matchesWarehouse = warehouseFilter === 'all' || receipt.warehouseLocation === warehouseFilter;
    
    // Receiver filtering
    const matchesReceiver = receiverFilter === 'all' || receipt.receivedBy === receiverFilter;
    
    return matchesSearch && matchesStatus && matchesDate && matchesWarehouse && matchesReceiver;
  });
  
  // Handle PO selection for receipt
  const handlePOSelect = (poId) => {
    const po = purchaseOrders.find(po => po.id === poId);
    if (po) {
      setSelectedPO(po);
      setReceiptData(prev => ({
        ...prev,
        poId,
        items: po.items.map(item => ({
          ...item,
          receivedQuantity: item.quantity,
          qualityCheck: 'passed',
          notes: ''
        }))
      }));
    }
  };
  
  // Handle item quantity change
  const handleItemChange = (index, field, value) => {
    const updatedItems = [...receiptData.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setReceiptData(prev => ({ ...prev, items: updatedItems }));
  };
  
  // Handle photo upload
  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Process each file
    const newPhotos = files.map(file => ({
      id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file),
      file
    }));
    
    setPhotos(prev => [...prev, ...newPhotos]);
  };
  
  // Remove photo
  const handleRemovePhoto = (photoId) => {
    setPhotos(prev => prev.filter(photo => photo.id !== photoId));
  };
  
  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!receiptData.poId) newErrors.poId = 'Purchase order is required';
    if (!receiptData.receiptDate) newErrors.receiptDate = 'Receipt date is required';
    if (!receiptData.receivedBy) newErrors.receivedBy = 'Receiver is required';
    if (!receiptData.warehouseLocation) newErrors.warehouseLocation = 'Warehouse location is required';
    
    // Validate items
    const itemErrors = [];
    receiptData.items.forEach((item, index) => {
      const itemError = {};
      if (item.receivedQuantity === '' || isNaN(item.receivedQuantity)) {
        itemError.receivedQuantity = 'Valid quantity is required';
      }
      if (Object.keys(itemError).length > 0) {
        itemErrors[index] = itemError;
      }
    });
    
    if (itemErrors.length > 0) {
      newErrors.items = itemErrors;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Submit receipt
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Check for discrepancies
    const hasQuantityDiscrepancies = receiptData.items.some(
      item => parseInt(item.receivedQuantity) !== parseInt(item.quantity)
    );
    
    const hasQualityDiscrepancies = receiptData.items.some(
      item => item.qualityCheck === 'failed'
    );
    
    const hasDiscrepancies = hasQuantityDiscrepancies || hasQualityDiscrepancies || receiptData.deliveryCondition === 'damaged';
    
    // Create receipt object
    const newReceipt = {
      id: `GRN-${Date.now().toString().slice(-6)}`,
      poId: receiptData.poId,
      vendor: selectedPO.vendor,
      receiptDate: new Date(`${receiptData.receiptDate}T${receiptData.receiptTime || '00:00'}`).toISOString(),
      receivedBy: receiptData.receivedBy,
      warehouseLocation: receiptData.warehouseLocation,
      status: 'completed',
      carrierName: receiptData.carrierName,
      trackingNumber: receiptData.trackingNumber,
      packageCount: parseInt(receiptData.packageCount),
      deliveryCondition: receiptData.deliveryCondition,
      notes: receiptData.notes,
      items: receiptData.items,
      hasDiscrepancies,
      photos: photos.map(photo => ({
        id: photo.id,
        name: photo.name,
        url: photo.url
      }))
    };
    
    // Simulate API call
    setTimeout(() => {
      // Update receipts
      setReceipts(prev => [newReceipt, ...prev]);
      
      // Update PO status
      updatePurchaseOrder(receiptData.poId, { 
        status: 'received',
        receivedAt: new Date().toISOString()
      });
      
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // If there are discrepancies, show the report
      if (hasDiscrepancies) {
        setSelectedReceipt(newReceipt);
        setShowDiscrepancyReport(true);
      } else {
        // Reset form after a delay
        setTimeout(() => {
          setShowReceiptModal(false);
          setSubmitSuccess(false);
          resetForm();
        }, 2000);
      }
    }, 1500);
  };
  
  // Reset form
  const resetForm = () => {
    setReceiptData({
      poId: '',
      receiptDate: new Date().toISOString().split('T')[0],
      receiptTime: new Date().toTimeString().slice(0, 5),
      receivedBy: '',
      warehouseLocation: '',
      carrierName: '',
      trackingNumber: '',
      packageCount: 1,
      deliveryCondition: 'good',
      notes: '',
      items: []
    });
    setPhotos([]);
    setSelectedPO(null);
    setErrors({});
  };
  
  // Handle AI assistant query
  const handleAIQuery = () => {
    if (!aiQuery.trim()) return;
    
    // Add user message
    setAiResponses(prev => [...prev, { 
      id: Date.now(), 
      type: 'user', 
      message: aiQuery 
    }]);
    
    setIsAiTyping(true);
    setAiQuery('');
    
    // Simulate AI response
    setTimeout(() => {
      const response = generateAIResponse(aiQuery);
      setAiResponses(prev => [...prev, { 
        id: Date.now(), 
        type: 'ai', 
        message: response 
      }]);
      setIsAiTyping(false);
    }, 1000 + Math.random() * 1000);
  };
  
  // Generate AI response based on query
  const generateAIResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('discrepancy') || lowerQuery.includes('difference')) {
      return "When you encounter a discrepancy between ordered and received quantities, document it clearly with photos if possible. The system will automatically generate a discrepancy report that will be sent to the vendor and procurement team. For quality issues, use the quality check dropdown and add detailed notes about the specific problems.";
    }
    
    if (lowerQuery.includes('damage') || lowerQuery.includes('broken')) {
      return "For damaged items, mark the delivery condition as 'damaged' and take clear photos of the damage. Select 'failed' for the quality check of affected items and provide detailed notes. The system will automatically initiate a return merchandise authorization (RMA) process with the vendor.";
    }
    
    if (lowerQuery.includes('partial') || lowerQuery.includes('incomplete')) {
      return "For partial deliveries, enter the actual quantity received for each item. The system will automatically keep the purchase order open for the remaining items. You can create multiple receipts against the same PO as additional shipments arrive.";
    }
    
    if (lowerQuery.includes('photo') || lowerQuery.includes('picture') || lowerQuery.includes('image')) {
      return "You can upload photos by clicking the 'Upload Photos' button. Photos are helpful for documenting package condition, item quality issues, or proof of delivery. All photos are stored securely and linked to the goods receipt record.";
    }
    
    if (lowerQuery.includes('workflow') || lowerQuery.includes('process')) {
      return "The goods receipt process involves: 1) Selecting the PO to receive against, 2) Documenting the receipt details including date, location, and carrier info, 3) Verifying received quantities and quality, 4) Uploading supporting photos if needed, and 5) Submitting the receipt. If there are discrepancies, a report will be generated for resolution.";
    }
    
    // Default response
    return "I'm your goods receipt assistant. I can help with questions about receiving items, handling discrepancies, documenting quality issues, or navigating the receipt process. What specific information do you need?";
  };
  
  // Scroll to bottom of AI chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiResponses, isAiTyping]);
  
  // Get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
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
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <Package className="w-3 h-3 mr-1" />
            {status}
          </span>
        );
    }
  };
  
  // Get discrepancy badge
  const getDiscrepancyBadge = (receipt) => {
    if (!receipt.hasDiscrepancies) return null;
    
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
        <AlertTriangle className="w-3 h-3 mr-1" />
        Discrepancies
      </span>
    );
  };
  
  // View receipt details
  const handleViewReceipt = (receipt) => {
    setSelectedReceipt(receipt);
    setShowReceiptDetails(true);
  };
  
  // Calculate discrepancy statistics
  const calculateDiscrepancyStats = (receipt) => {
    if (!receipt) return {};
    
    const totalItems = receipt.items.length;
    const itemsWithQuantityIssues = receipt.items.filter(
      item => parseInt(item.receivedQuantity) !== parseInt(item.quantity)
    ).length;
    
    const itemsWithQualityIssues = receipt.items.filter(
      item => item.qualityCheck === 'failed'
    ).length;
    
    const totalOrderedQuantity = receipt.items.reduce((sum, item) => sum + parseInt(item.quantity), 0);
    const totalReceivedQuantity = receipt.items.reduce((sum, item) => sum + parseInt(item.receivedQuantity), 0);
    
    const quantityVariancePercent = totalOrderedQuantity > 0 
      ? ((totalReceivedQuantity - totalOrderedQuantity) / totalOrderedQuantity * 100).toFixed(1)
      : 0;
    
    return {
      totalItems,
      itemsWithQuantityIssues,
      itemsWithQualityIssues,
      totalOrderedQuantity,
      totalReceivedQuantity,
      quantityVariancePercent
    };
  };
  
  // Print receipt
  const handlePrintReceipt = () => {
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
          <p className="text-gray-600 mt-2">Manage and document receipt of ordered items</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => setShowAIAssistant(!showAIAssistant)}
            className="btn-secondary"
          >
            <Bot className="w-4 h-4 mr-2" />
            AI Assistant
          </button>
          <button 
            onClick={() => setShowReceiptModal(true)}
            className="btn-primary"
          >
            <Package className="w-4 h-4 mr-2" />
            Record Receipt
          </button>
        </div>
      </motion.div>

      {/* Search and Filters */}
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
              placeholder="Search by GRN, PO number, vendor, or receiver..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          {/* Filter Toggle */}
          <div className="flex justify-between items-center">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center text-sm text-gray-600 hover:text-gray-900"
            >
              <Filter className="w-4 h-4 mr-1" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
              {showFilters ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </button>
            
            <div className="text-sm text-gray-600">
              Showing {filteredReceipts.length} of {receipts.length} receipts
            </div>
          </div>
          
          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Statuses</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="yesterday">Yesterday</option>
                  <option value="last7days">Last 7 Days</option>
                  <option value="last30days">Last 30 Days</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse</label>
                <select
                  value={warehouseFilter}
                  onChange={(e) => setWarehouseFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Warehouses</option>
                  {warehouseLocations.map((location, index) => (
                    <option key={index} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Receiver</label>
                <select
                  value={receiverFilter}
                  onChange={(e) => setReceiverFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Receivers</option>
                  {receiverPersonnel.map((person, index) => (
                    <option key={index} value={person}>{person}</option>
                  ))}
                </select>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Receipts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {filteredReceipts.map((receipt, index) => (
          <motion.div
            key={receipt.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleViewReceipt(receipt)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{receipt.id}</h3>
                  {getStatusBadge(receipt.status)}
                  {getDiscrepancyBadge(receipt)}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    <span>PO: {receipt.poId}</span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>Vendor: {receipt.vendor}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Received: {new Date(receipt.receiptDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{receipt.warehouseLocation.split(' - ')[0]}</span>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Received by:</span> {receipt.receivedBy} • 
                    <span className="font-medium ml-2">Items:</span> {receipt.items.length} • 
                    <span className="font-medium ml-2">Packages:</span> {receipt.packageCount}
                    {receipt.trackingNumber && (
                      <>
                        <span className="font-medium ml-2">Tracking:</span> {receipt.trackingNumber}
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
                    handleViewReceipt(receipt);
                  }}
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button 
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Print functionality
                    handlePrintReceipt();
                  }}
                >
                  <Printer className="w-4 h-4" />
                </button>
                {receipt.hasDiscrepancies && (
                  <button 
                    className="p-2 text-amber-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedReceipt(receipt);
                      setShowDiscrepancyReport(true);
                    }}
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </button>
                )}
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
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all' || warehouseFilter !== 'all' || receiverFilter !== 'all'
                ? 'No receipts found'
                : 'No receipts yet'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all' || warehouseFilter !== 'all' || receiverFilter !== 'all'
                ? 'Try adjusting your search criteria or filters to find the receipts you\'re looking for.'
                : 'Get started by recording your first goods receipt.'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && dateFilter === 'all' && warehouseFilter === 'all' && receiverFilter === 'all' && (
              <button 
                onClick={() => setShowReceiptModal(true)}
                className="btn-primary"
              >
                <Package className="w-4 h-4 mr-2" />
                Record First Receipt
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Create Receipt Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Record Goods Receipt</h2>
                <button
                  onClick={() => {
                    if (!isSubmitting) {
                      setShowReceiptModal(false);
                      resetForm();
                    }
                  }}
                  className="text-gray-400 hover:text-gray-600"
                  disabled={isSubmitting}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-gray-900">Receipt Recorded Successfully!</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    The goods receipt has been recorded and the inventory has been updated.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Receipt Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="poId" className="block text-sm font-medium text-gray-700 mb-2">
                          Purchase Order <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="poId"
                          value={receiptData.poId}
                          onChange={(e) => handlePOSelect(e.target.value)}
                          className={`input ${errors.poId ? 'border-red-300' : ''}`}
                          required
                        >
                          <option value="">Select Purchase Order</option>
                          {purchaseOrders
                            .filter(po => po.status === 'approved' || po.status === 'shipped')
                            .map(po => (
                              <option key={po.id} value={po.id}>
                                {po.id} - {po.vendor} (${po.total.toLocaleString()})
                              </option>
                            ))}
                        </select>
                        {errors.poId && <p className="mt-1 text-sm text-red-600">{errors.poId}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="receiptDate" className="block text-sm font-medium text-gray-700 mb-2">
                          Receipt Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="receiptDate"
                          type="date"
                          value={receiptData.receiptDate}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, receiptDate: e.target.value }))}
                          className={`input ${errors.receiptDate ? 'border-red-300' : ''}`}
                          required
                        />
                        {errors.receiptDate && <p className="mt-1 text-sm text-red-600">{errors.receiptDate}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="receiptTime" className="block text-sm font-medium text-gray-700 mb-2">
                          Receipt Time <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="receiptTime"
                          type="time"
                          value={receiptData.receiptTime}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, receiptTime: e.target.value }))}
                          className={`input ${errors.receiptTime ? 'border-red-300' : ''}`}
                          required
                        />
                        {errors.receiptTime && <p className="mt-1 text-sm text-red-600">{errors.receiptTime}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="receivedBy" className="block text-sm font-medium text-gray-700 mb-2">
                          Received By <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="receivedBy"
                          value={receiptData.receivedBy}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, receivedBy: e.target.value }))}
                          className={`input ${errors.receivedBy ? 'border-red-300' : ''}`}
                          required
                        >
                          <option value="">Select Receiver</option>
                          {receiverPersonnel.map((person, index) => (
                            <option key={index} value={person}>{person}</option>
                          ))}
                        </select>
                        {errors.receivedBy && <p className="mt-1 text-sm text-red-600">{errors.receivedBy}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="warehouseLocation" className="block text-sm font-medium text-gray-700 mb-2">
                          Warehouse Location <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="warehouseLocation"
                          value={receiptData.warehouseLocation}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, warehouseLocation: e.target.value }))}
                          className={`input ${errors.warehouseLocation ? 'border-red-300' : ''}`}
                          required
                        >
                          <option value="">Select Location</option>
                          {warehouseLocations.map((location, index) => (
                            <option key={index} value={location}>{location}</option>
                          ))}
                        </select>
                        {errors.warehouseLocation && <p className="mt-1 text-sm text-red-600">{errors.warehouseLocation}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="packageCount" className="block text-sm font-medium text-gray-700 mb-2">
                          Package Count <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="packageCount"
                          type="number"
                          min="1"
                          value={receiptData.packageCount}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, packageCount: e.target.value }))}
                          className="input"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Shipping Information */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="carrierName" className="block text-sm font-medium text-gray-700 mb-2">
                          Carrier Name
                        </label>
                        <input
                          id="carrierName"
                          type="text"
                          value={receiptData.carrierName}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, carrierName: e.target.value }))}
                          className="input"
                          placeholder="e.g., FedEx, UPS, DHL"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="trackingNumber" className="block text-sm font-medium text-gray-700 mb-2">
                          Tracking Number
                        </label>
                        <input
                          id="trackingNumber"
                          type="text"
                          value={receiptData.trackingNumber}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, trackingNumber: e.target.value }))}
                          className="input"
                          placeholder="e.g., 1Z999AA10123456784"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="deliveryCondition" className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Condition <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="deliveryCondition"
                          value={receiptData.deliveryCondition}
                          onChange={(e) => setReceiptData(prev => ({ ...prev, deliveryCondition: e.target.value }))}
                          className="input"
                          required
                        >
                          <option value="good">Good - No visible damage</option>
                          <option value="minor_damage">Minor Damage - Packaging slightly damaged</option>
                          <option value="damaged">Damaged - Significant package damage</option>
                          <option value="severely_damaged">Severely Damaged - Contents likely affected</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  {/* Photo Documentation */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Photo Documentation</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6">
                        <div className="text-center">
                          <Camera className="mx-auto h-12 w-12 text-gray-400" />
                          <div className="mt-2">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current.click()}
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
                          </div>
                          <p className="mt-1 text-xs text-gray-500">
                            Upload photos of package condition, damages, or proof of delivery
                          </p>
                        </div>
                      </div>
                      
                      {photos.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {photos.map(photo => (
                            <div key={photo.id} className="relative">
                              <img 
                                src={photo.url} 
                                alt={photo.name} 
                                className="h-32 w-full object-cover rounded-lg"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemovePhoto(photo.id)}
                                className="absolute top-2 right-2 bg-red-100 text-red-600 rounded-full p-1 hover:bg-red-200"
                              >
                                <X className="w-4 h-4" />
                              </button>
                              <p className="text-xs text-gray-500 truncate mt-1">{photo.name}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Line Items */}
                  {receiptData.items.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Line Items</h3>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordered</th>
                              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Received</th>
                              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variance</th>
                              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quality Check</th>
                              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {receiptData.items.map((item, index) => {
                              const variance = item.receivedQuantity - item.quantity;
                              const hasVariance = variance !== 0;
                              
                              return (
                                <tr key={index}>
                                  <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                                  <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                                  <td className="px-3 py-3 whitespace-nowrap">
                                    <input
                                      type="number"
                                      min="0"
                                      value={item.receivedQuantity}
                                      onChange={(e) => handleItemChange(index, 'receivedQuantity', e.target.value)}
                                      className={`input w-20 ${errors.items && errors.items[index]?.receivedQuantity ? 'border-red-300' : ''}`}
                                      required
                                    />
                                  </td>
                                  <td className={`px-3 py-3 whitespace-nowrap text-sm ${
                                    hasVariance ? (variance > 0 ? 'text-green-600' : 'text-red-600') : 'text-gray-500'
                                  }`}>
                                    {hasVariance ? (variance > 0 ? `+${variance}` : variance) : '0'}
                                  </td>
                                  <td className="px-3 py-3 whitespace-nowrap">
                                    <select
                                      value={item.qualityCheck}
                                      onChange={(e) => handleItemChange(index, 'qualityCheck', e.target.value)}
                                      className="input"
                                    >
                                      <option value="passed">Passed</option>
                                      <option value="failed">Failed</option>
                                    </select>
                                  </td>
                                  <td className="px-3 py-3">
                                    <input
                                      type="text"
                                      value={item.notes || ''}
                                      onChange={(e) => handleItemChange(index, 'notes', e.target.value)}
                                      className="input"
                                      placeholder="Add notes about this item..."
                                    />
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                  
                  {/* Notes */}
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      rows="3"
                      value={receiptData.notes}
                      onChange={(e) => setReceiptData(prev => ({ ...prev, notes: e.target.value }))}
                      className="input"
                      placeholder="Add any additional notes or observations..."
                    ></textarea>
                  </div>
                  
                  {/* Submit Button */}
                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => {
                        setShowReceiptModal(false);
                        resetForm();
                      }}
                      className="btn-secondary"
                      disabled={isSubmitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !receiptData.poId}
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
                          Record Receipt
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Receipt Details Modal */}
      {showReceiptDetails && selectedReceipt && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-semibold text-gray-900">Goods Receipt Details</h2>
                  {getStatusBadge(selectedReceipt.status)}
                  {getDiscrepancyBadge(selectedReceipt)}
                </div>
                <button
                  onClick={() => setShowReceiptDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Receipt Header */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Receipt Information</h3>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-900"><span className="font-medium">GRN:</span> {selectedReceipt.id}</p>
                      <p className="text-sm text-gray-900"><span className="font-medium">PO:</span> {selectedReceipt.poId}</p>
                      <p className="text-sm text-gray-900"><span className="font-medium">Vendor:</span> {selectedReceipt.vendor}</p>
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">Received:</span> {new Date(selectedReceipt.receiptDate).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Warehouse Information</h3>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-900"><span className="font-medium">Location:</span> {selectedReceipt.warehouseLocation}</p>
                      <p className="text-sm text-gray-900"><span className="font-medium">Received By:</span> {selectedReceipt.receivedBy}</p>
                      <p className="text-sm text-gray-900"><span className="font-medium">Package Count:</span> {selectedReceipt.packageCount}</p>
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">Condition:</span> {selectedReceipt.deliveryCondition.replace(/_/g, ' ')}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Shipping Information</h3>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-900"><span className="font-medium">Carrier:</span> {selectedReceipt.carrierName || 'N/A'}</p>
                      <p className="text-sm text-gray-900"><span className="font-medium">Tracking:</span> {selectedReceipt.trackingNumber || 'N/A'}</p>
                      {selectedReceipt.notes && (
                        <p className="text-sm text-gray-900"><span className="font-medium">Notes:</span> {selectedReceipt.notes}</p>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Receipt Items */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Received Items</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordered</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Received</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variance</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quality</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {selectedReceipt.items.map((item, index) => {
                          const variance = item.receivedQuantity - item.quantity;
                          const hasVariance = variance !== 0;
                          
                          return (
                            <tr key={index} className={item.qualityCheck === 'failed' ? 'bg-red-50' : ''}>
                              <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                              <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                              <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">{item.receivedQuantity}</td>
                              <td className={`px-3 py-3 whitespace-nowrap text-sm ${
                                hasVariance ? (variance > 0 ? 'text-green-600' : 'text-red-600') : 'text-gray-500'
                              }`}>
                                {hasVariance ? (variance > 0 ? `+${variance}` : variance) : '0'}
                              </td>
                              <td className="px-3 py-3 whitespace-nowrap">
                                {item.qualityCheck === 'passed' ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Passed
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    <XCircle className="w-3 h-3 mr-1" />
                                    Failed
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-3 text-sm text-gray-500">{item.notes || '-'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
                
                {/* Photos */}
                {selectedReceipt.photos && selectedReceipt.photos.length > 0 && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Documentation Photos</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {selectedReceipt.photos.map(photo => (
                        <div key={photo.id} className="relative">
                          <img 
                            src={photo.url} 
                            alt={photo.name} 
                            className="h-32 w-full object-cover rounded-lg"
                          />
                          <p className="text-xs text-gray-500 truncate mt-1">{photo.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowReceiptDetails(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintReceipt}
                    className="btn-primary"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print Receipt
                  </button>
                  {selectedReceipt.hasDiscrepancies && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowReceiptDetails(false);
                        setShowDiscrepancyReport(true);
                      }}
                      className="btn-warning"
                    >
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      View Discrepancies
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Discrepancy Report Modal */}
      {showDiscrepancyReport && selectedReceipt && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-semibold text-gray-900">Discrepancy Report</h2>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Requires Attention
                  </span>
                </div>
                <button
                  onClick={() => setShowDiscrepancyReport(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Receipt Reference */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Receipt Number</p>
                      <p className="font-medium">{selectedReceipt.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Purchase Order</p>
                      <p className="font-medium">{selectedReceipt.poId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Vendor</p>
                      <p className="font-medium">{selectedReceipt.vendor}</p>
                    </div>
                  </div>
                </div>
                
                {/* Discrepancy Summary */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Discrepancy Summary</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {(() => {
                      const stats = calculateDiscrepancyStats(selectedReceipt);
                      return (
                        <>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-500">Items with Quantity Issues</p>
                            <p className="text-xl font-semibold text-amber-600">{stats.itemsWithQuantityIssues} of {stats.totalItems}</p>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-500">Items with Quality Issues</p>
                            <p className="text-xl font-semibold text-amber-600">{stats.itemsWithQualityIssues} of {stats.totalItems}</p>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-500">Quantity Variance</p>
                            <p className="text-xl font-semibold text-amber-600">{stats.quantityVariancePercent}%</p>
                          </div>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-500">Package Condition</p>
                            <p className="text-xl font-semibold text-amber-600 capitalize">{selectedReceipt.deliveryCondition.replace(/_/g, ' ')}</p>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
                
                {/* Discrepancy Details */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Discrepancy Details</h3>
                  
                  <div className="space-y-4">
                    {/* Quantity Discrepancies */}
                    {selectedReceipt.items.some(item => parseInt(item.receivedQuantity) !== parseInt(item.quantity)) && (
                      <div className="bg-amber-50 p-4 rounded-lg">
                        <h4 className="font-medium text-amber-800 mb-3">Quantity Discrepancies</h4>
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-amber-200">
                            <thead>
                              <tr>
                                <th className="px-3 py-2 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Item</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Ordered</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Received</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-amber-700 uppercase tracking-wider">Variance</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-amber-200">
                              {selectedReceipt.items
                                .filter(item => parseInt(item.receivedQuantity) !== parseInt(item.quantity))
                                .map((item, index) => {
                                  const variance = item.receivedQuantity - item.quantity;
                                  return (
                                    <tr key={index}>
                                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.quantity}</td>
                                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.receivedQuantity}</td>
                                      <td className={`px-3 py-2 whitespace-nowrap text-sm font-medium ${
                                        variance > 0 ? 'text-green-600' : 'text-red-600'
                                      }`}>
                                        {variance > 0 ? `+${variance}` : variance}
                                      </td>
                                    </tr>
                                  );
                                })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {/* Quality Issues */}
                    {selectedReceipt.items.some(item => item.qualityCheck === 'failed') && (
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h4 className="font-medium text-red-800 mb-3">Quality Issues</h4>
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-red-200">
                            <thead>
                              <tr>
                                <th className="px-3 py-2 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Item</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Issue</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-red-200">
                              {selectedReceipt.items
                                .filter(item => item.qualityCheck === 'failed')
                                .map((item, index) => (
                                  <tr key={index}>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                                    <td className="px-3 py-2 text-sm text-gray-900">{item.notes || 'Quality check failed'}</td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {/* Package Condition */}
                    {selectedReceipt.deliveryCondition !== 'good' && (
                      <div className="bg-amber-50 p-4 rounded-lg">
                        <h4 className="font-medium text-amber-800 mb-3">Package Condition Issues</h4>
                        <p className="text-sm text-amber-700">
                          Package received in <span className="font-medium capitalize">{selectedReceipt.deliveryCondition.replace(/_/g, ' ')}</span> condition.
                          {selectedReceipt.notes && (
                            <span className="block mt-2">{selectedReceipt.notes}</span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* AI Recommendations */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Zap className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">AI Recommendations</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        {(() => {
                          const hasQuantityIssues = selectedReceipt.items.some(
                            item => parseInt(item.receivedQuantity) !== parseInt(item.quantity)
                          );
                          const hasQualityIssues = selectedReceipt.items.some(
                            item => item.qualityCheck === 'failed'
                          );
                          const hasPackageIssues = selectedReceipt.deliveryCondition !== 'good';
                          
                          if (hasQuantityIssues && hasQualityIssues) {
                            return (
                              <p>
                                This shipment has both quantity and quality issues. Recommend initiating a supplier non-conformance report and contacting the vendor immediately. Consider partial payment for the acceptable items only.
                              </p>
                            );
                          } else if (hasQuantityIssues) {
                            return (
                              <p>
                                This shipment has quantity discrepancies. Recommend contacting the vendor to resolve the missing items and updating the invoice to reflect the actual quantities received.
                              </p>
                            );
                          } else if (hasQualityIssues) {
                            return (
                              <p>
                                This shipment has quality issues. Recommend initiating a return merchandise authorization (RMA) process for the affected items and requesting replacement.
                              </p>
                            );
                          } else if (hasPackageIssues) {
                            return (
                              <p>
                                The package condition is compromised. Recommend thorough inspection of all items and documentation of any potential hidden damage.
                              </p>
                            );
                          } else {
                            return (
                              <p>
                                No significant issues detected. Process the receipt normally.
                              </p>
                            );
                          }
                        })()}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowDiscrepancyReport(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintReceipt}
                    className="btn-primary"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print Report
                  </button>
                  <button
                    type="button"
                    className="btn-warning"
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Notify Vendor
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* AI Assistant Panel */}
      {showAIAssistant && (
        <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-xl z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center">
              <div className="bg-primary-600 rounded-full p-2 mr-3">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Goods Receipt Assistant</h3>
                <p className="text-xs text-gray-500">Powered by AI</p>
              </div>
            </div>
            <button
              onClick={() => setShowAIAssistant(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto max-h-96">
            <div className="space-y-4">
              {aiResponses.length === 0 ? (
                <div className="text-center py-8">
                  <Bot className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">How can I help?</h3>
                  <p className="text-gray-600 mb-4">
                    Ask me anything about goods receipt processing, handling discrepancies, or documentation requirements.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <button 
                      onClick={() => {
                        setAiQuery("How do I handle a partial delivery?");
                        handleAIQuery();
                      }}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 px-2 py-1 rounded-md"
                    >
                      How do I handle a partial delivery?
                    </button>
                    <button 
                      onClick={() => {
                        setAiQuery("What should I do if items are damaged?");
                        handleAIQuery();
                      }}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 px-2 py-1 rounded-md"
                    >
                      What should I do if items are damaged?
                    </button>
                    <button 
                      onClick={() => {
                        setAiQuery("Explain the goods receipt workflow");
                        handleAIQuery();
                      }}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 px-2 py-1 rounded-md"
                    >
                      Explain the goods receipt workflow
                    </button>
                  </div>
                </div>
              ) : (
                aiResponses.map(response => (
                  <div
                    key={response.id}
                    className={`flex ${response.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start max-w-[80%] ${response.type === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex-shrink-0 rounded-full w-8 h-8 flex items-center justify-center ${
                        response.type === 'user' ? 'bg-primary-600' : 'bg-gray-200'
                      }`}>
                        {response.type === 'user' ? (
                          <User className="w-5 h-5 text-white" />
                        ) : (
                          <Bot className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                      <div className={`mx-2 p-3 rounded-lg ${
                        response.type === 'user' 
                          ? 'bg-primary-600 text-white' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        <p className="text-sm">{response.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
              
              {isAiTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 rounded-full w-8 h-8 bg-gray-200 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="mx-2 p-3 rounded-lg bg-gray-100">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAIQuery()}
                placeholder="Ask me anything about goods receipt..."
                className="flex-1 input text-sm"
              />
              <button
                onClick={handleAIQuery}
                disabled={!aiQuery.trim() || isAiTyping}
                className={`ml-2 p-2 rounded-full ${
                  !aiQuery.trim() || isAiTyping ? 'bg-gray-200 text-gray-400' : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GoodsReceipt;