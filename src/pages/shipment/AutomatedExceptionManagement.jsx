import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronRight ,
  Package,
  AlertCircle, 
  CheckCircle, 
  Clock, 
  Filter, 
  Search, 
  User, 
  Calendar, 
  ArrowLeft, 
  Plus, 
  X, 
  ChevronDown, 
  ChevronUp, 
  Edit, 
  Trash2, 
  Save,
  Loader2,
  FileText,
  Flag,
  BarChart3,
  Zap,
  RefreshCw,
  Download,
  Settings,
  MessageSquare,
  Send,
  Bell,
  Eye,
  Sliders,
  RotateCw
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function AutomatedExceptionManagement() {
  const navigate = useNavigate();
  const { 
    shipments,
    getExceptionHeatmapData,
    isLoading 
  } = useShipmentStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [allExceptions, setAllExceptions] = useState([]);
  const [filteredExceptions, setFilteredExceptions] = useState([]);
  const [expandedExceptions, setExpandedExceptions] = useState({});
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [comments, setComments] = useState({});
  const [aiSuggestions, setAiSuggestions] = useState({});
  const [isLoadingAi, setIsLoadingAi] = useState({});
  const [automationRules, setAutomationRules] = useState([
    {
      id: 'rule-1',
      name: 'Document Discrepancy Auto-Assignment',
      description: 'Automatically assign document discrepancies to the document team',
      conditions: [
        { field: 'type', operator: 'equals', value: 'Document Discrepancy' }
      ],
      actions: [
        { type: 'assign', value: 'Document Team' },
        { type: 'setPriority', value: 'Medium' }
      ],
      status: 'active'
    },
    {
      id: 'rule-2',
      name: 'High Value Shipment Escalation',
      description: 'Escalate exceptions for shipments with value over $100,000',
      conditions: [
        { field: 'shipmentValue', operator: 'greaterThan', value: 100000 }
      ],
      actions: [
        { type: 'setPriority', value: 'High' },
        { type: 'notify', value: 'Logistics Manager' }
      ],
      status: 'active'
    },
    {
      id: 'rule-3',
      name: 'Customs Hold Auto-Response',
      description: 'Automatically prepare documentation for customs holds',
      conditions: [
        { field: 'type', operator: 'equals', value: 'Customs Hold' }
      ],
      actions: [
        { type: 'generateDocuments', value: 'Customs Response Package' },
        { type: 'notify', value: 'Customs Broker' }
      ],
      status: 'active'
    }
  ]);
  
  const [alertConfigurations, setAlertConfigurations] = useState([
    {
      id: 'alert-1',
      name: 'Shipment Delay Alert',
      description: 'Alert when shipment is delayed by more than 2 days',
      conditions: [
        { field: 'delayDays', operator: 'greaterThan', value: 2 }
      ],
      notifications: [
        { channel: 'email', recipients: ['logistics@landmark.com'] },
        { channel: 'system', recipients: ['Logistics Team'] }
      ],
      status: 'active'
    },
    {
      id: 'alert-2',
      name: 'Document Missing Alert',
      description: 'Alert when required documents are missing 3 days before arrival',
      conditions: [
        { field: 'missingDocuments', operator: 'isNotEmpty', value: null },
        { field: 'daysToArrival', operator: 'lessThan', value: 3 }
      ],
      notifications: [
        { channel: 'email', recipients: ['documents@landmark.com'] },
        { channel: 'system', recipients: ['Document Team'] }
      ],
      status: 'active'
    },
    {
      id: 'alert-3',
      name: 'High Risk Shipment Alert',
      description: 'Alert for shipments with high compliance risk score',
      conditions: [
        { field: 'riskScore', operator: 'greaterThan', value: 70 }
      ],
      notifications: [
        { channel: 'email', recipients: ['compliance@landmark.com'] },
        { channel: 'system', recipients: ['Compliance Team'] },
        { channel: 'sms', recipients: ['+1234567890'] }
      ],
      status: 'active'
    }
  ]);
  
  // Collect all exceptions from all shipments
  useEffect(() => {
    const exceptions = [];
    
    shipments.forEach(shipment => {
      shipment.exceptions.forEach(exception => {
        exceptions.push({
          ...exception,
          shipmentId: shipment.id,
          shipmentReference: shipment.referenceNumber,
          supplier: shipment.supplier.name,
          shipmentValue: shipment.items.reduce((sum, item) => sum + item.totalValue, 0)
        });
      });
    });
    
    // Add some mock automated exceptions
    const automatedExceptions = [
      {
        id: 'auto-exc-1',
        type: 'Document Discrepancy',
        status: 'Open',
        priority: 'Medium',
        description: 'AI detected discrepancy in Commercial Invoice',
        details: 'The total value on the commercial invoice ($24,850) does not match the declared value ($24,950).',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        assignedTo: 'Document Team',
        resolution: null,
        resolvedAt: null,
        shipmentId: 'SHP-2024-001',
        shipmentReference: 'REF-001-2024',
        supplier: 'TechSupply Inc.',
        shipmentValue: 124998.50,
        automated: true,
        aiConfidence: 92
      },
      {
        id: 'auto-exc-2',
        type: 'Customs Hold',
        status: 'Open',
        priority: 'High',
        description: 'Automated alert: Customs hold detected',
        details: 'Shipment has been placed on hold by customs. Reason: Additional documentation required for HS code verification.',
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        assignedTo: 'Customs Team',
        resolution: null,
        resolvedAt: null,
        shipmentId: 'SHP-2024-002',
        shipmentReference: 'REF-002-2024',
        supplier: 'Global Electronics',
        shipmentValue: 1739890.00,
        automated: true,
        aiConfidence: 98
      },
      {
        id: 'auto-exc-3',
        type: 'Shipping Delay',
        status: 'Open',
        priority: 'Medium',
        description: 'AI predicted delay: Port congestion',
        details: 'Based on current port conditions and historical data, this shipment is likely to be delayed by 3-5 days due to congestion at the destination port.',
        createdAt: new Date(Date.now() - 43200000).toISOString(), // 12 hours ago
        assignedTo: null,
        resolution: null,
        resolvedAt: null,
        shipmentId: 'SHP-2024-003',
        shipmentReference: 'REF-003-2024',
        supplier: 'Office Plus',
        shipmentValue: 16949.25,
        automated: true,
        aiConfidence: 85
      }
    ];
    
    setAllExceptions([...exceptions, ...automatedExceptions]);
    setFilteredExceptions([...exceptions, ...automatedExceptions]);
  }, [shipments]);
  
  // Filter exceptions when search term or filters change
  useEffect(() => {
    if (allExceptions.length > 0) {
      let filtered = [...allExceptions];
      
      // Apply search filter
      if (searchTerm) {
        filtered = filtered.filter(exception => 
          exception.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          exception.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
          exception.shipmentReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
          exception.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (exception.assignedTo && exception.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }
      
      // Apply status filter
      if (statusFilter !== 'all') {
        filtered = filtered.filter(exception => exception.status === statusFilter);
      }
      
      // Apply priority filter
      if (priorityFilter !== 'all') {
        filtered = filtered.filter(exception => exception.priority.toLowerCase() === priorityFilter.toLowerCase());
      }
      
      // Apply type filter
      if (typeFilter !== 'all') {
        filtered = filtered.filter(exception => exception.type === typeFilter);
      }
      
      setFilteredExceptions(filtered);
    }
  }, [allExceptions, searchTerm, statusFilter, priorityFilter, typeFilter]);
  
  // Toggle exception expansion
  const toggleExceptionExpansion = (exceptionId) => {
    setExpandedExceptions(prev => ({
      ...prev,
      [exceptionId]: !prev[exceptionId]
    }));
  };
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      // In a real app, this would fetch fresh data
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Handle comment submission
  const handleAddComment = (exceptionId) => {
    if (!comments[exceptionId]) return;
    
    // In a real app, this would call an API to add the comment
    // For now, we'll just reset the comment field
    setComments({
      ...comments,
      [exceptionId]: ''
    });
  };
  
  // Get AI suggestions for resolution
  const getAiSuggestions = (exceptionId, exceptionType) => {
    setIsLoadingAi({
      ...isLoadingAi,
      [exceptionId]: true
    });
    
    // Simulate AI processing
    setTimeout(() => {
      // Generate suggestions based on exception type
      let suggestions = [];
      
      switch (exceptionType) {
        case 'Document Discrepancy':
          suggestions = [
            'Request updated document from supplier with corrected information',
            'Accept minor discrepancy and note in system for future reference',
            'Escalate to compliance team for further review'
          ];
          break;
        case 'Customs Hold':
          suggestions = [
            'Provide additional documentation requested by customs',
            'Contact customs broker to expedite clearance',
            'Submit revised customs declaration with corrected information'
          ];
          break;
        case 'Shipping Delay':
          suggestions = [
            'Notify internal stakeholders of the delay',
            'Request updated ETA from carrier',
            'Evaluate alternative shipping options if critical'
          ];
          break;
        case 'Quantity Variance':
          suggestions = [
            'Accept variance if within tolerance limits (±5%)',
            'Request partial shipment documentation from supplier',
            'Initiate claim process for missing items'
          ];
          break;
        default:
          suggestions = [
            'Investigate root cause with relevant stakeholders',
            'Document findings and implement corrective action',
            'Update procedures to prevent recurrence'
          ];
      }
      
      setAiSuggestions({
        ...aiSuggestions,
        [exceptionId]: suggestions
      });
      
      setIsLoadingAi({
        ...isLoadingAi,
        [exceptionId]: false
      });
    }, 1500);
  };
  
  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-red-100 text-red-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get priority badge color
  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Open':
        return <AlertCircle className="w-4 h-4" />;
      case 'In Progress':
        return <Clock className="w-4 h-4" />;
      case 'Resolved':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };
  
  // Get unique exception types
  const exceptionTypes = [...new Set(allExceptions.map(exception => exception.type))];
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Automated Exception Management</h1>
          <p className="mt-2 text-gray-600">AI-powered exception detection, management, and resolution</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => setShowAlertsModal(true)}
            className="btn-secondary"
          >
            <Bell className="w-4 h-4 mr-2" />
            Alert Settings
          </button>
          <button
            type="button"
            onClick={() => setShowRulesModal(true)}
            className="btn-secondary"
          >
            <Settings className="w-4 h-4 mr-2" />
            Automation Rules
          </button>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-primary"
          >
            {isRefreshing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Refreshing...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search exceptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Types</option>
              {exceptionTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            
            <button
              type="button"
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className="btn-secondary"
            >
              <Filter className="w-4 h-4 mr-2" />
              {showFilterPanel ? 'Hide Filters' : 'More Filters'}
            </button>
          </div>
        </div>
        
        {/* Advanced Filters Panel */}
        {showFilterPanel && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Range
                </label>
                <div className="flex space-x-2">
                  <input
                    type="date"
                    className="input w-full"
                    placeholder="From"
                  />
                  <input
                    type="date"
                    className="input w-full"
                    placeholder="To"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assigned To
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Search by assignee"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Automation Source
                </label>
                <select className="input">
                  <option value="all">All Sources</option>
                  <option value="ai">AI Detected</option>
                  <option value="rule">Rule Based</option>
                  <option value="manual">Manually Created</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setPriorityFilter('all');
                  setTypeFilter('all');
                  setShowFilterPanel(false);
                }}
                className="btn-secondary"
              >
                Reset All Filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Exceptions List */}
      <div className="space-y-4">
        {filteredExceptions.length > 0 ? (
          filteredExceptions.map((exception) => (
            <div 
              key={exception.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Exception Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleExceptionExpansion(exception.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{exception.description}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(exception.status)}`}>
                        {getStatusIcon(exception.status)}
                        <span className="ml-1">{exception.status}</span>
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(exception.priority)}`}>
                        <Flag className="w-3 h-3 mr-1" />
                        {exception.priority} Priority
                      </span>
                      {exception.automated && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          <Zap className="w-3 h-3 mr-1" />
                          AI Detected
                        </span>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Created: {new Date(exception.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Type: {exception.type}</span>
                      </div>
                      <div className="flex items-center">
                        <Package className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Shipment: {exception.shipmentReference}</span>
                      </div>
                      {exception.assignedTo && (
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1 text-gray-400" />
                          <span>Assigned to: {exception.assignedTo}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    {expandedExceptions[exception.id] ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
              
              {/* Exception Details (Expanded) */}
              {expandedExceptions[exception.id] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-200 p-4 bg-gray-50"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Exception Details */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Exception Details</h4>
                      <div className="bg-white p-3 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-700 whitespace-pre-line">
                          {exception.details || 'No detailed information provided.'}
                        </p>
                        
                        {exception.status === 'Resolved' && (
                          <div className="mt-4 pt-3 border-t border-gray-200">
                            <h5 className="text-sm font-medium text-gray-900 mb-2">Resolution</h5>
                            <p className="text-sm text-gray-700">
                              {exception.resolution}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Resolved on {new Date(exception.resolvedAt).toLocaleString()}
                            </p>
                          </div>
                        )}
                        
                        {exception.automated && exception.aiConfidence && (
                          <div className="mt-4 pt-3 border-t border-gray-200">
                            <div className="flex items-center justify-between mb-1">
                              <h5 className="text-xs font-medium text-gray-700">AI Confidence</h5>
                              <span className="text-xs font-medium text-gray-900">{exception.aiConfidence}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div 
                                className={`h-1.5 rounded-full ${
                                  exception.aiConfidence >= 90 ? 'bg-green-500' :
                                  exception.aiConfidence >= 70 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${exception.aiConfidence}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Shipment Information */}
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Shipment Information</h4>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-500">Reference</p>
                              <p className="text-sm font-medium text-gray-900">{exception.shipmentReference}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Supplier</p>
                              <p className="text-sm font-medium text-gray-900">{exception.supplier}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Value</p>
                              <p className="text-sm font-medium text-gray-900">${exception.shipmentValue.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Status</p>
                              <p className="text-sm font-medium text-gray-900">
                                {shipments.find(s => s.id === exception.shipmentId)?.shipmentDetails.status || 'Unknown'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="mt-3 pt-3 border-t border-gray-200 flex justify-end">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/shipment/details/${exception.shipmentId}`);
                              }}
                              className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                            >
                              View Shipment
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Actions */}
                      {exception.status !== 'Resolved' && (
                        <div className="mt-4 flex space-x-3">
                          <button
                            type="button"
                            className="btn-primary text-sm"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Resolve
                          </button>
                          <button
                            type="button"
                            className="btn-secondary text-sm"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-secondary text-sm"
                          >
                            <User className="w-4 h-4 mr-1" />
                            Assign
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {/* AI Suggestions and Comments */}
                    <div>
                      {/* AI Suggestions */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-900">AI Resolution Suggestions</h4>
                          {!aiSuggestions[exception.id] && !isLoadingAi[exception.id] && (
                            <button
                              type="button"
                              onClick={() => getAiSuggestions(exception.id, exception.type)}
                              className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                            >
                              <Zap className="w-4 h-4 mr-1" />
                              Get Suggestions
                            </button>
                          )}
                        </div>
                        
                        {isLoadingAi[exception.id] ? (
                          <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center justify-center">
                            <Loader2 className="w-5 h-5 text-primary-600 animate-spin mr-2" />
                            <span className="text-sm text-gray-600">Generating suggestions...</span>
                          </div>
                        ) : aiSuggestions[exception.id] ? (
                          <div className="bg-white p-3 rounded-lg border border-gray-200">
                            <ul className="space-y-2">
                              {aiSuggestions[exception.id].map((suggestion, index) => (
                                <li key={index} className="flex items-start">
                                  <Zap className="w-4 h-4 text-primary-600 mr-2 mt-0.5" />
                                  <span className="text-sm text-gray-700">{suggestion}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : (
                          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                            <Zap className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">
                              AI suggestions will appear here
                            </p>
                          </div>
                        )}
                      </div>
                      
                      {/* Automation Details */}
                      {exception.automated && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-3">Automation Details</h4>
                          <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                            <div className="flex items-start">
                              <Zap className="w-4 h-4 text-purple-600 mr-2 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-purple-900">AI-Detected Exception</p>
                                <p className="text-sm text-purple-700 mt-1">
                                  This exception was automatically detected by our AI system based on pattern recognition and anomaly detection.
                                </p>
                                <div className="mt-2 text-xs text-purple-600">
                                  <p>Detected on: {new Date(exception.createdAt).toLocaleString()}</p>
                                  <p>Applied rules: Document Discrepancy Auto-Assignment</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* Comments Section */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Comments</h4>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          {/* Comment list would go here */}
                          <div className="text-center py-3">
                            <MessageSquare className="w-6 h-6 text-gray-300 mx-auto mb-1" />
                            <p className="text-sm text-gray-500">No comments yet</p>
                          </div>
                          
                          {/* Add comment */}
                          {exception.status !== 'Resolved' && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <div className="flex space-x-2">
                                <input
                                  type="text"
                                  placeholder="Add a comment..."
                                  value={comments[exception.id] || ''}
                                  onChange={(e) => setComments({
                                    ...comments,
                                    [exception.id]: e.target.value
                                  })}
                                  className="input py-1 text-sm flex-1"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleAddComment(exception.id)}
                                  disabled={!comments[exception.id]}
                                  className="btn-primary text-sm py-1"
                                >
                                  <Send className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-lg font-medium text-gray-900 mb-1">No Exceptions Found</h2>
            <p className="text-gray-500 mb-6">
              {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all' || typeFilter !== 'all' ? 
                'No exceptions match your current filters. Try adjusting your search criteria.' : 
                'There are no exceptions in the system. This could mean everything is running smoothly!'}
            </p>
          </div>
        )}
      </div>
      
      {/* Automation Rules Modal */}
      {showRulesModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Exception Automation Rules</h2>
                <button
                  type="button"
                  onClick={() => setShowRulesModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600">
                  Configure rules to automatically detect, categorize, and respond to exceptions.
                </p>
              </div>
              
              <div className="space-y-4">
                {automationRules.map((rule) => (
                  <div key={rule.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{rule.name}</h3>
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          rule.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {rule.status === 'active' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <Clock className="w-3 h-3 mr-1" />
                          )}
                          {rule.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{rule.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Conditions</h4>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <ul className="space-y-2">
                            {rule.conditions.map((condition, index) => (
                              <li key={index} className="text-sm text-gray-700">
                                <span className="font-medium">{condition.field}</span> {condition.operator} {condition.value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Actions</h4>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <ul className="space-y-2">
                            {rule.actions.map((action, index) => (
                              <li key={index} className="text-sm text-gray-700">
                                <span className="font-medium">{action.type}</span>: {action.value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex justify-end space-x-2">
                      <button
                        type="button"
                        className="btn-secondary text-sm"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-secondary text-sm"
                      >
                        <RotateCw className="w-4 h-4 mr-1" />
                        {rule.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200 flex justify-between">
                <button
                  type="button"
                  className="btn-secondary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Rule
                </button>
                <button
                  type="button"
                  onClick={() => setShowRulesModal(false)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Alert Configurations Modal */}
      {showAlertsModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Alert Configurations</h2>
                <button
                  type="button"
                  onClick={() => setShowAlertsModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600">
                  Configure automated alerts for exception detection and notification.
                </p>
              </div>
              
              <div className="space-y-4">
                {alertConfigurations.map((alert) => (
                  <div key={alert.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{alert.name}</h3>
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          alert.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {alert.status === 'active' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <Clock className="w-3 h-3 mr-1" />
                          )}
                          {alert.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{alert.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Conditions</h4>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <ul className="space-y-2">
                            {alert.conditions.map((condition, index) => (
                              <li key={index} className="text-sm text-gray-700">
                                <span className="font-medium">{condition.field}</span> {condition.operator} {condition.value !== null ? condition.value : ''}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Notifications</h4>
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <ul className="space-y-2">
                            {alert.notifications.map((notification, index) => (
                              <li key={index} className="text-sm text-gray-700">
                                <span className="font-medium capitalize">{notification.channel}</span>: {notification.recipients.join(', ')}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex justify-end space-x-2">
                      <button
                        type="button"
                        className="btn-secondary text-sm"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-secondary text-sm"
                      >
                        <RotateCw className="w-4 h-4 mr-1" />
                        {alert.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200 flex justify-between">
                <button
                  type="button"
                  className="btn-secondary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Alert
                </button>
                <button
                  type="button"
                  onClick={() => setShowAlertsModal(false)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default AutomatedExceptionManagement;