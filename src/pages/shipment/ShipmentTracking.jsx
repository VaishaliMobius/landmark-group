import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Truck, 
  Package, 
  ArrowLeft, 
  Loader2, 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  Info,
  Globe,
  Ship,
  Plane,
  Building,
  FileText,
  MessageSquare,
  Send,
  Plus,
  X
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function ShipmentTracking() {
  const { shipmentId } = useParams();
  const navigate = useNavigate();
  const { 
    getShipmentById, 
    getTimelineByShipmentId,
    addTimelineEvent,
    isLoading 
  } = useShipmentStore();
  
  const [shipment, setShipment] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    event: '',
    location: '',
    notes: ''
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showPredictions, setShowPredictions] = useState(false);
  const [predictions, setPredictions] = useState(null);
  const [isLoadingPredictions, setIsLoadingPredictions] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [comment, setComment] = useState('');
  
  // Load shipment and timeline
  useEffect(() => {
    if (shipmentId) {
      const shipmentData = getShipmentById(shipmentId);
      if (shipmentData) {
        setShipment(shipmentData);
        const timelineData = getTimelineByShipmentId(shipmentId);
        setTimeline(timelineData);
      }
    }
  }, [shipmentId, getShipmentById, getTimelineByShipmentId]);
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      const shipmentData = getShipmentById(shipmentId);
      if (shipmentData) {
        setShipment(shipmentData);
        const timelineData = getTimelineByShipmentId(shipmentId);
        setTimeline(timelineData);
      }
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Handle add event
  const handleAddEvent = async () => {
    if (!newEvent.event) return;
    
    try {
      await addTimelineEvent(shipmentId, newEvent);
      
      // Update local state
      const updatedTimeline = getTimelineByShipmentId(shipmentId);
      setTimeline(updatedTimeline);
      
      // Reset form and close modal
      setNewEvent({
        event: '',
        location: '',
        notes: ''
      });
      setShowAddEventModal(false);
    } catch (error) {
      console.error('Error adding event:', error);
    }
  };
  
  // Get predictions
  const getPredictions = () => {
    setIsLoadingPredictions(true);
    
    // Simulate AI processing
    setTimeout(() => {
      // Generate predictions based on shipment data
      const predictedData = {
        estimatedDelivery: {
          date: new Date(shipment.shipmentDetails.estimatedArrival),
          confidence: 85,
          risk: 'Low'
        },
        potentialDelays: [
          {
            type: 'Weather',
            probability: 15,
            impact: 'Medium',
            potentialDelay: '1-2 days',
            location: shipment.destination.port
          },
          {
            type: 'Port Congestion',
            probability: 25,
            impact: 'Low',
            potentialDelay: '12-24 hours',
            location: shipment.destination.port
          }
        ],
        customsClearance: {
          estimatedTime: '24-48 hours',
          riskLevel: 'Low',
          recommendations: [
            'Ensure all documentation is complete and accurate',
            'Pre-file customs entry if possible'
          ]
        },
        alternativeRoutes: shipment.shipmentDetails.mode === 'Ocean' ? [
          {
            mode: 'Air',
            carrier: 'Express Air Freight',
            transitTime: '3-4 days',
            costIncrease: '+250%',
            recommendation: 'Consider for critical items only'
          }
        ] : []
      };
      
      setPredictions(predictedData);
      setShowPredictions(true);
      setIsLoadingPredictions(false);
    }, 2000);
  };
  
  // Handle comment submission
  const handleAddComment = () => {
    if (!comment) return;
    
    // In a real app, this would call an API to add the comment
    // For now, we'll just reset the comment field
    setComment('');
    setShowCommentBox(false);
  };
  
  // Get shipment status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Customs Hold':
        return 'bg-red-100 text-red-800';
      case 'Delayed':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get shipment status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'In Transit':
        return <Truck className="w-4 h-4" />;
      case 'Customs Hold':
        return <AlertCircle className="w-4 h-4" />;
      case 'Delayed':
        return <Clock className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };
  
  // Get mode icon
  const getModeIcon = (mode) => {
    switch (mode) {
      case 'Ocean':
        return <Ship className="w-5 h-5 text-blue-500" />;
      case 'Air':
        return <Plane className="w-5 h-5 text-blue-500" />;
      case 'Ground':
        return <Truck className="w-5 h-5 text-blue-500" />;
      default:
        return <Truck className="w-5 h-5 text-blue-500" />;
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
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Shipment Tracking</h1>
          <p className="mt-1 text-gray-600">
            Shipment: {shipment.referenceNumber} - {shipment.supplier.name}
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-secondary"
          >
            {isRefreshing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Refreshing...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Status
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setShowAddEventModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shipment Status */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Truck className="w-5 h-5 mr-2 text-primary-600" />
                Shipment Status
              </h2>
            </div>
            
            <div className="p-6">
              {/* Status Card */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className={`p-3 rounded-full ${
                      shipment.shipmentDetails.status === 'Delivered' ? 'bg-green-100' :
                      shipment.shipmentDetails.status === 'In Transit' ? 'bg-blue-100' :
                      shipment.shipmentDetails.status === 'Customs Hold' ? 'bg-red-100' :
                      'bg-yellow-100'
                    }`}>
                      {shipment.shipmentDetails.status === 'Delivered' ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : shipment.shipmentDetails.status === 'In Transit' ? (
                        <Truck className="w-6 h-6 text-blue-600" />
                      ) : shipment.shipmentDetails.status === 'Customs Hold' ? (
                        <AlertCircle className="w-6 h-6 text-red-600" />
                      ) : (
                        <Clock className="w-6 h-6 text-yellow-600" />
                      )}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">{shipment.shipmentDetails.status}</h3>
                      <p className="text-sm text-gray-600">
                        Last updated: {new Date(shipment.updatedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(shipment.shipmentDetails.status)}`}>
                      {getStatusIcon(shipment.shipmentDetails.status)}
                      <span className="ml-1">{shipment.shipmentDetails.status}</span>
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Shipment Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Origin</h3>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex">
                      <MapPin className="w-5 h-5 text-gray-400 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{shipment.origin.port}</p>
                        <p className="text-sm text-gray-600">{shipment.origin.city}, {shipment.origin.country}</p>
                        <p className="text-xs text-gray-500 mt-1">{shipment.origin.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Destination</h3>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex">
                      <MapPin className="w-5 h-5 text-gray-400 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{shipment.destination.port}</p>
                        <p className="text-sm text-gray-600">{shipment.destination.city}, {shipment.destination.country}</p>
                        <p className="text-xs text-gray-500 mt-1">{shipment.destination.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Transportation Details */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Transportation Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center">
                    {getModeIcon(shipment.shipmentDetails.mode)}
                    <div className="ml-3">
                      <p className="text-xs text-gray-500">Mode</p>
                      <p className="text-sm font-medium text-gray-900">{shipment.shipmentDetails.mode}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Building className="w-5 h-5 text-blue-500" />
                    <div className="ml-3">
                      <p className="text-xs text-gray-500">Carrier</p>
                      <p className="text-sm font-medium text-gray-900">{shipment.shipmentDetails.carrier}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 text-blue-500" />
                    <div className="ml-3">
                      <p className="text-xs text-gray-500">Incoterm</p>
                      <p className="text-sm font-medium text-gray-900">{shipment.shipmentDetails.incoterm}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Estimated Departure</h3>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(shipment.shipmentDetails.estimatedDeparture).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(shipment.shipmentDetails.estimatedDeparture).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Estimated Arrival</h3>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(shipment.shipmentDetails.estimatedArrival).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(shipment.shipmentDetails.estimatedArrival).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* AI Predictions Button */}
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={getPredictions}
                  disabled={isLoadingPredictions || showPredictions}
                  className="btn-secondary"
                >
                  {isLoadingPredictions ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Get AI Delivery Predictions
                    </>
                  )}
                </button>
              </div>
              
              {/* AI Predictions */}
              {showPredictions && predictions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-primary-500"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-md font-medium text-gray-900 flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-primary-600" />
                      AI Delivery Predictions
                    </h3>
                    
                    <button
                      type="button"
                      onClick={() => setShowPredictions(false)}
                      className="text-gray-400 hover:text-gray-500"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Estimated Delivery */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Estimated Delivery</h4>
                      <div className="bg-white p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Date:</span>
                          <span className="text-sm font-medium text-gray-900">
                            {predictions.estimatedDelivery.date.toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Confidence:</span>
                          <span className="text-sm font-medium text-gray-900">
                            {predictions.estimatedDelivery.confidence}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Risk Level:</span>
                          <span className={`text-sm font-medium ${
                            predictions.estimatedDelivery.risk === 'Low' ? 'text-green-600' :
                            predictions.estimatedDelivery.risk === 'Medium' ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                            {predictions.estimatedDelivery.risk}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Customs Clearance */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Customs Clearance</h4>
                      <div className="bg-white p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Estimated Time:</span>
                          <span className="text-sm font-medium text-gray-900">
                            {predictions.customsClearance.estimatedTime}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Risk Level:</span>
                          <span className={`text-sm font-medium ${
                            predictions.customsClearance.riskLevel === 'Low' ? 'text-green-600' :
                            predictions.customsClearance.riskLevel === 'Medium' ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                            {predictions.customsClearance.riskLevel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Potential Delays */}
                  {predictions.potentialDelays.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Potential Delays</h4>
                      <div className="bg-white p-3 rounded-lg">
                        <div className="space-y-3">
                          {predictions.potentialDelays.map((delay, index) => (
                            <div key={index} className="flex items-start">
                              <AlertCircle className={`w-4 h-4 mr-2 mt-0.5 ${
                                delay.impact === 'High' ? 'text-red-500' :
                                delay.impact === 'Medium' ? 'text-yellow-500' :
                                'text-blue-500'
                              }`} />
                              <div>
                                <p className="text-sm font-medium text-gray-900">{delay.type}</p>
                                <div className="flex flex-wrap gap-x-4 text-xs text-gray-600">
                                  <span>Probability: {delay.probability}%</span>
                                  <span>Impact: {delay.impact}</span>
                                  <span>Potential Delay: {delay.potentialDelay}</span>
                                  <span>Location: {delay.location}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Alternative Routes */}
                  {predictions.alternativeRoutes.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Alternative Routes</h4>
                      <div className="bg-white p-3 rounded-lg">
                        <div className="space-y-3">
                          {predictions.alternativeRoutes.map((route, index) => (
                            <div key={index} className="flex items-start">
                              <Zap className="w-4 h-4 text-primary-600 mr-2 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-gray-900">{route.mode} via {route.carrier}</p>
                                <div className="flex flex-wrap gap-x-4 text-xs text-gray-600">
                                  <span>Transit Time: {route.transitTime}</span>
                                  <span>Cost Increase: {route.costIncrease}</span>
                                </div>
                                <p className="text-xs text-gray-600 mt-1">{route.recommendation}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Recommendations */}
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Recommendations</h4>
                    <div className="bg-white p-3 rounded-lg">
                      <ul className="space-y-2">
                        {predictions.customsClearance.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start">
                            <Zap className="w-4 h-4 text-primary-600 mr-2 mt-0.5" />
                            <span className="text-sm text-gray-700">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
        
        {/* Shipment Documents */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary-600" />
                Shipment Documents
              </h2>
            </div>
            
            <div className="p-4">
              {shipment.documents.length > 0 ? (
                <div className="space-y-3">
                  {shipment.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-2" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.type}</p>
                          <p className="text-xs text-gray-500">{doc.number}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        doc.status === 'Verified' ? 'bg-green-100 text-green-800' :
                        doc.status === 'Needs Review' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No documents uploaded yet</p>
                </div>
              )}
              
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => navigate(`/shipment/documents/${shipmentId}`)}
                  className="btn-secondary w-full"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Manage Documents
                </button>
              </div>
            </div>
          </div>
          
          {/* Communication */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mt-6">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-primary-600" />
                Communication
              </h2>
            </div>
            
            <div className="p-4">
              {/* Comments would go here */}
              <div className="text-center py-6">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No comments yet</p>
              </div>
              
              {showCommentBox ? (
                <div className="mt-4">
                  <textarea
                    className="input w-full"
                    rows="3"
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  ></textarea>
                  <div className="mt-2 flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowCommentBox(false)}
                      className="btn-secondary text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddComment}
                      disabled={!comment}
                      className="btn-primary text-sm"
                    >
                      <Send className="w-4 h-4 mr-1" />
                      Send
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowCommentBox(true)}
                    className="btn-secondary w-full"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Add Comment
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Timeline */}
      <div className="mt-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-primary-600" />
              Shipment Timeline
            </h2>
          </div>
          
          <div className="p-6">
            <div className="relative">
              {timeline.length > 0 ? (
                timeline.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).map((event, index) => (
                  <div key={event.id} className="mb-8 relative">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-100">
                          {event.event.includes('Created') ? (
                            <Package className="w-5 h-5 text-primary-600" />
                          ) : event.event.includes('Document') ? (
                            <FileText className="w-5 h-5 text-primary-600" />
                          ) : event.event.includes('Transit') ? (
                            <Truck className="w-5 h-5 text-primary-600" />
                          ) : event.event.includes('Delivered') ? (
                            <CheckCircle className="w-5 h-5 text-primary-600" />
                          ) : event.event.includes('Customs') ? (
                            <Globe className="w-5 h-5 text-primary-600" />
                          ) : (
                            <Clock className="w-5 h-5 text-primary-600" />
                          )}
                        </div>
                        
                        {/* Vertical line connecting events */}
                        {index < timeline.length - 1 && (
                          <div className="absolute left-5 top-10 w-0.5 h-16 bg-gray-200"></div>
                        )}
                      </div>
                      
                      <div className="ml-4 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                          <div>
                            <h4 className="text-base font-medium text-gray-900">{event.event}</h4>
                            <p className="text-sm text-gray-600">{event.location}</p>
                          </div>
                          
                          <div className="mt-2 sm:mt-0">
                            <span className="text-sm text-gray-500">
                              {new Date(event.timestamp).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        {event.notes && (
                          <div className="mt-2 text-sm text-gray-600">
                            <p>{event.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No timeline events yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Add Event Modal */}
      {showAddEventModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Add Timeline Event</h2>
                <button
                  type="button"
                  onClick={() => setShowAddEventModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event
                  </label>
                  <select
                    className="input"
                    value={newEvent.event}
                    onChange={(e) => setNewEvent({...newEvent, event: e.target.value})}
                    required
                  >
                    <option value="">Select event type...</option>
                    <option value="Shipment Picked Up">Shipment Picked Up</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Arrived at Port">Arrived at Port</option>
                    <option value="Customs Processing">Customs Processing</option>
                    <option value="Customs Cleared">Customs Cleared</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Delayed">Delayed</option>
                    <option value="Exception">Exception</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter location"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes
                  </label>
                  <textarea
                    className="input"
                    rows="3"
                    placeholder="Add any additional details"
                    value={newEvent.notes}
                    onChange={(e) => setNewEvent({...newEvent, notes: e.target.value})}
                  ></textarea>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddEventModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddEvent}
                  disabled={!newEvent.event || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Event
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

export default ShipmentTracking;