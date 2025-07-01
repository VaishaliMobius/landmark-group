import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  Filter, 
  Search, 
  User, 
  Calendar, 
  MessageSquare, 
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
  Download
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function ExceptionHandling() {
  const { shipmentId } = useParams();
  const navigate = useNavigate();
  const { 
    getShipmentById, 
    getExceptionsByShipmentId,
    addExceptionToShipment,
    resolveException,
    isLoading 
  } = useShipmentStore();
  
  const [shipment, setShipment] = useState(null);
  const [exceptions, setExceptions] = useState([]);
  const [filteredExceptions, setFilteredExceptions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [selectedException, setSelectedException] = useState(null);
  const [expandedExceptions, setExpandedExceptions] = useState({});
  const [newException, setNewException] = useState({
    type: '',
    priority: 'Medium',
    description: '',
    details: '',
    assignedTo: ''
  });
  const [resolution, setResolution] = useState('');
  const [comments, setComments] = useState({});
  const [aiSuggestions, setAiSuggestions] = useState({});
  const [isLoadingAi, setIsLoadingAi] = useState({});
  
  // Load shipment and exceptions
  useEffect(() => {
    if (shipmentId) {
      const shipmentData = getShipmentById(shipmentId);
      if (shipmentData) {
        setShipment(shipmentData);
        const exceptionData = getExceptionsByShipmentId(shipmentId);
        setExceptions(exceptionData);
        setFilteredExceptions(exceptionData);
      }
    }
  }, [shipmentId, getShipmentById, getExceptionsByShipmentId]);
  
  // Filter exceptions when filters change
  useEffect(() => {
    if (exceptions.length > 0) {
      let filtered = [...exceptions];
      
      // Apply search filter
      if (searchTerm) {
        filtered = filtered.filter(exception => 
          exception.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          exception.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
      
      setFilteredExceptions(filtered);
    }
  }, [exceptions, searchTerm, statusFilter, priorityFilter]);
  
  // Handle exception creation
  const handleCreateException = async () => {
    if (!newException.type || !newException.description) return;
    
    try {
      const createdException = await addExceptionToShipment(shipmentId, newException);
      
      // Update local state
      setExceptions(prev => [createdException, ...prev]);
      
      // Reset form and close modal
      setNewException({
        type: '',
        priority: 'Medium',
        description: '',
        details: '',
        assignedTo: ''
      });
      setShowCreateModal(false);
    } catch (error) {
      console.error('Error creating exception:', error);
    }
  };
  
  // Handle exception resolution
  const handleResolveException = async () => {
    if (!selectedException || !resolution) return;
    
    try {
      await resolveException(shipmentId, selectedException.id, resolution);
      
      // Update local state
      setExceptions(prev => 
        prev.map(exc => 
          exc.id === selectedException.id ? 
          { ...exc, status: 'Resolved', resolution, resolvedAt: new Date().toISOString() } : 
          exc
        )
      );
      
      // Reset form and close modal
      setResolution('');
      setSelectedException(null);
      setShowResolveModal(false);
    } catch (error) {
      console.error('Error resolving exception:', error);
    }
  };
  
  // Handle comment submission
  const handleAddComment = (exceptionId) => {
    if (!comments[exceptionId]) return;
    
    // In a real app, this would call an API to add the comment
    // For now, we'll just update the local state
    
    // Reset the comment field
    setComments({
      ...comments,
      [exceptionId]: ''
    });
  };
  
  // Toggle exception expansion
  const toggleExceptionExpansion = (exceptionId) => {
    setExpandedExceptions(prev => ({
      ...prev,
      [exceptionId]: !prev[exceptionId]
    }));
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
        case 'Quantity Variance':
          suggestions = [
            'Accept variance if within tolerance limits (±5%)',
            'Request partial shipment documentation from supplier',
            'Initiate claim process for missing items'
          ];
          break;
        case 'Shipping Delay':
          suggestions = [
            'Request updated ETA from carrier',
            'Notify internal stakeholders of delay',
            'Evaluate alternative shipping options if critical'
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
  
  if (!shipment) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin mr-3" />
        <p className="text-gray-600">Loading shipment data...</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate(`/shipment/details/${shipmentId}`)}
            className="flex items-center text-primary-600 hover:text-primary-800"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back to Shipment</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Exception Management</h1>
          <p className="mt-1 text-gray-600">
            Shipment: {shipment.referenceNumber} - {shipment.supplier.name}
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            className="btn-secondary"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Exception Analytics
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Exception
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
            
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setPriorityFilter('all');
              }}
              className="btn-secondary"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset Filters
            </button>
          </div>
        </div>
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
                      </div>
                      
                      {/* Actions */}
                      {exception.status !== 'Resolved' && (
                        <div className="mt-4 flex space-x-3">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedException(exception);
                              setShowResolveModal(true);
                            }}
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
                                  <MessageSquare className="w-4 h-4" />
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
              {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all' ? 
                'No exceptions match your current filters. Try adjusting your search criteria.' : 
                'This shipment has no exceptions. Create a new exception if needed.'}
            </p>
            {!searchTerm && statusFilter === 'all' && priorityFilter === 'all' && (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Exception
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Create Exception Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Create New Exception</h2>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Exception Type
                  </label>
                  <select
                    className="input"
                    value={newException.type}
                    onChange={(e) => setNewException({...newException, type: e.target.value})}
                    required
                  >
                    <option value="">Select exception type...</option>
                    <option value="Document Discrepancy">Document Discrepancy</option>
                    <option value="Customs Hold">Customs Hold</option>
                    <option value="Shipping Delay">Shipping Delay</option>
                    <option value="Quantity Variance">Quantity Variance</option>
                    <option value="Quality Issue">Quality Issue</option>
                    <option value="Compliance Issue">Compliance Issue</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <select
                    className="input"
                    value={newException.priority}
                    onChange={(e) => setNewException({...newException, priority: e.target.value})}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Brief description of the exception"
                    value={newException.description}
                    onChange={(e) => setNewException({...newException, description: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Details
                  </label>
                  <textarea
                    className="input"
                    rows="4"
                    placeholder="Provide detailed information about the exception"
                    value={newException.details}
                    onChange={(e) => setNewException({...newException, details: e.target.value})}
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assign To (Optional)
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter name or leave blank"
                    value={newException.assignedTo}
                    onChange={(e) => setNewException({...newException, assignedTo: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateException}
                  disabled={!newException.type || !newException.description || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Exception
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Resolve Exception Modal */}
      {showResolveModal && selectedException && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Resolve Exception</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowResolveModal(false);
                    setSelectedException(null);
                    setResolution('');
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-900 mb-1">{selectedException.description}</h3>
                <p className="text-sm text-gray-600">{selectedException.type} • {selectedException.priority} Priority</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Resolution Details
                  </label>
                  <textarea
                    className="input"
                    rows="4"
                    placeholder="Describe how this exception was resolved"
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                    required
                  ></textarea>
                </div>
                
                {/* AI Suggestions */}
                {aiSuggestions[selectedException.id] && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Zap className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">AI Suggestions</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <ul className="space-y-1">
                            {aiSuggestions[selectedException.id].map((suggestion, index) => (
                              <li 
                                key={index} 
                                className="cursor-pointer hover:underline"
                                onClick={() => setResolution(suggestion)}
                              >
                                {suggestion}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowResolveModal(false);
                    setSelectedException(null);
                    setResolution('');
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleResolveException}
                  disabled={!resolution || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Resolving...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark as Resolved
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default ExceptionHandling;