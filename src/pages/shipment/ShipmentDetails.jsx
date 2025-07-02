import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  FileText, 
  AlertCircle, 
  Globe, 
  Clock, 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Download, 
  Loader2, 
  CheckCircle, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Building, 
  Mail, 
  Phone,
  Ship,
  Plane,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Eye,
  MessageSquare,
  Send
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function ShipmentDetails() {
  const { shipmentId } = useParams();
  const navigate = useNavigate();
  const { getShipmentById, isLoading } = useShipmentStore();
  
  const [shipment, setShipment] = useState(null);
  const [showItemsDetails, setShowItemsDetails] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [comment, setComment] = useState('');
  
  // Load shipment data
  useEffect(() => {
    if (shipmentId) {
      const shipmentData = getShipmentById(shipmentId);
      if (shipmentData) {
        setShipment(shipmentData);
      }
    }
  }, [shipmentId, getShipmentById]);
  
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
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-600 hover:text-primary-800"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Shipment Details</h1>
          <p className="mt-1 text-gray-600">
            {shipment.referenceNumber} - {shipment.supplier.name}
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => navigate(`/shipment/edit/${shipmentId}`)}
            className="btn-secondary"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Shipment
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate(`/shipment/tracking/${shipmentId}`)}
          >
            <Truck className="w-4 h-4 mr-2" />
            Track Shipment
          </button>
        </div>
      </div>
      
      {/* Status Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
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
          
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate(`/shipment/documents/${shipmentId}`)}
              className="btn-secondary text-sm"
            >
              <FileText className="w-4 h-4 mr-1" />
              Documents
            </button>
            <button
              type="button"
              onClick={() => navigate(`/shipment/exceptions/${shipmentId}`)}
              className="btn-secondary text-sm"
            >
              <AlertCircle className="w-4 h-4 mr-1" />
              Exceptions
              {shipment.exceptions.length > 0 && (
                <span className="ml-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {shipment.exceptions.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/shipment/customs/${shipmentId}`)}
              className="btn-secondary text-sm"
            >
              <Globe className="w-4 h-4 mr-1" />
              Customs
            </button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipment Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Package className="w-5 h-5 mr-2 text-primary-600" />
                Shipment Information
              </h2>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              
              <div className="mt-6 pt-6 border-t border-gray-200">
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
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500">Estimated Departure</p>
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(shipment.shipmentDetails.estimatedDeparture).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(shipment.shipmentDetails.estimatedDeparture).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500">Estimated Arrival</p>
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
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Physical Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Total Weight</p>
                    <p className="text-sm font-medium text-gray-900">
                      {shipment.shipmentDetails.totalWeight} {shipment.shipmentDetails.weightUnit}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500">Total Volume</p>
                    <p className="text-sm font-medium text-gray-900">
                      {shipment.shipmentDetails.totalVolume} {shipment.shipmentDetails.volumeUnit}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500">Pallet Count</p>
                    <p className="text-sm font-medium text-gray-900">
                      {shipment.shipmentDetails.palletCount}
                    </p>
                  </div>
                  
                  {shipment.shipmentDetails.containerType && (
                    <>
                      <div>
                        <p className="text-xs text-gray-500">Container Type</p>
                        <p className="text-sm font-medium text-gray-900">
                          {shipment.shipmentDetails.containerType}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500">Container Count</p>
                        <p className="text-sm font-medium text-gray-900">
                          {shipment.shipmentDetails.containerCount}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Items */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div 
              className="p-4 border-b border-gray-200 flex justify-between items-center cursor-pointer"
              onClick={() => setShowItemsDetails(!showItemsDetails)}
            >
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Package className="w-5 h-5 mr-2 text-primary-600" />
                Shipment Items
              </h2>
              
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">
                  {shipment.items.length} item{shipment.items.length !== 1 ? 's' : ''}
                </span>
                {showItemsDetails ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </div>
            
            {showItemsDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Description
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Quantity
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Unit Value
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Value
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            HS Code
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Origin
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {shipment.items.map((item, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {item.description}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {item.quantity} {item.unitOfMeasure}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              ${item.unitValue.toFixed(2)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              ${item.totalValue.toFixed(2)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {item.hsCode || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {item.countryOfOrigin}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50">
                        <tr>
                          <td colSpan="3" className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                            Total:
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            ${shipment.items.reduce((sum, item) => sum + item.totalValue, 0).toFixed(2)}
                          </td>
                          <td colSpan="2"></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
          
          {/* Timeline */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-primary-600" />
                Shipment Timeline
              </h2>
            </div>
            
            <div className="p-6">
              <div className="relative">
                {shipment.timeline.length > 0 ? (
                  shipment.timeline.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).map((event, index) => (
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
                          {index < shipment.timeline.length - 1 && (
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
              
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => navigate(`/shipment/tracking/${shipmentId}`)}
                  className="btn-secondary"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Timeline
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Supplier Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Building className="w-5 h-5 mr-2 text-primary-600" />
                Supplier Information
              </h2>
            </div>
            
            <div className="p-4">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-2">
                  <Building className="h-8 w-8 text-gray-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">{shipment.supplier.name}</h3>
                <p className="text-sm text-gray-600">{shipment.supplier.location}</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm text-gray-900">{shipment.supplier.contactEmail}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm text-gray-900">{shipment.supplier.contactPhone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Documents */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary-600" />
                Documents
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
          
          {/* Compliance Status */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Globe className="w-5 h-5 mr-2 text-primary-600" />
                Compliance Status
              </h2>
            </div>
            
            <div className="p-4">
              <div className={`p-3 rounded-lg ${
                shipment.compliance.status === 'Compliant' ? 'bg-green-50' :
                shipment.compliance.status === 'Pending Review' ? 'bg-yellow-50' :
                'bg-red-50'
              }`}>
                <div className="flex items-center">
                  {shipment.compliance.status === 'Compliant' ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  ) : shipment.compliance.status === 'Pending Review' ? (
                    <AlertCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                  )}
                  <span className="text-sm font-medium">
                    {shipment.compliance.status}
                  </span>
                </div>
              </div>
              
              {shipment.compliance.missingDocuments.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Missing Documents</h3>
                  <ul className="space-y-1">
                    {shipment.compliance.missingDocuments.map((doc, index) => (
                      <li key={index} className="flex items-center text-sm text-red-600">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => navigate(`/shipment/customs/${shipmentId}`)}
                  className="btn-secondary w-full"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Manage Customs
                </button>
              </div>
            </div>
          </div>
          
          {/* Communication */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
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
    </div>
  );
}

export default ShipmentDetails;