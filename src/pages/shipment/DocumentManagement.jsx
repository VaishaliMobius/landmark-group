import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Trash2, 
  Eye, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Zap, 
  ArrowLeft, 
  Plus, 
  X, 
  Loader2,
  Calendar,
  RefreshCw,
  Paperclip,
  ChevronDown,
  ChevronUp,
  Edit,
  Save
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function DocumentManagement() {
  const navigate = useNavigate();
  const { 
    shipments, 
    getShipmentById,
    addDocumentToShipment,
    isLoading 
  } = useShipmentStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [documentTypeFilter, setDocumentTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [allDocuments, setAllDocuments] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [expandedDocuments, setExpandedDocuments] = useState({});
  const [selectedShipment, setSelectedShipment] = useState('');
  const [newDocument, setNewDocument] = useState({
    file: null,
    type: '',
    number: '',
    issueDate: new Date().toISOString().split('T')[0]
  });
  
  // Collect all documents from all shipments
  useEffect(() => {
    const documents = [];
    
    shipments.forEach(shipment => {
      shipment.documents.forEach(doc => {
        documents.push({
          ...doc,
          shipmentId: shipment.id,
          shipmentReference: shipment.referenceNumber,
          supplier: shipment.supplier.name
        });
      });
    });
    
    setAllDocuments(documents);
    setFilteredDocuments(documents);
  }, [shipments]);
  
  // Filter documents when search term or filters change
  useEffect(() => {
    let filtered = [...allDocuments];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(doc => 
        doc.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.shipmentReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.supplier.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply document type filter
    if (documentTypeFilter !== 'all') {
      filtered = filtered.filter(doc => doc.type === documentTypeFilter);
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(doc => doc.status === statusFilter);
    }
    
    setFilteredDocuments(filtered);
  }, [searchTerm, documentTypeFilter, statusFilter, allDocuments]);
  
  // Toggle document expansion
  const toggleDocumentExpansion = (docId) => {
    setExpandedDocuments(prev => ({
      ...prev,
      [docId]: !prev[docId]
    }));
  };
  
  // Handle file selection for new document
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setNewDocument({
        ...newDocument,
        file: e.target.files[0]
      });
    }
  };
  
  // Handle upload new document
  const handleUploadDocument = async () => {
    if (!newDocument.file || !newDocument.type || !newDocument.number || !selectedShipment) return;
    
    try {
      // Add the document to the shipment
      await addDocumentToShipment(selectedShipment, {
        type: newDocument.type,
        number: newDocument.number,
        issueDate: new Date(newDocument.issueDate).toISOString(),
        url: URL.createObjectURL(newDocument.file)
      });
      
      // Reset form and close modal
      setNewDocument({
        file: null,
        type: '',
        number: '',
        issueDate: new Date().toISOString().split('T')[0]
      });
      setSelectedShipment('');
      setShowUploadModal(false);
      
      // Refresh documents
      const updatedDocuments = [];
      shipments.forEach(shipment => {
        shipment.documents.forEach(doc => {
          updatedDocuments.push({
            ...doc,
            shipmentId: shipment.id,
            shipmentReference: shipment.referenceNumber,
            supplier: shipment.supplier.name
          });
        });
      });
      
      setAllDocuments(updatedDocuments);
      setFilteredDocuments(updatedDocuments);
    } catch (error) {
      console.error('Error uploading document:', error);
    }
  };
  
  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified':
        return 'bg-green-100 text-green-800';
      case 'Needs Review':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pending Review':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verified':
        return <CheckCircle className="w-4 h-4" />;
      case 'Needs Review':
        return <AlertCircle className="w-4 h-4" />;
      case 'Pending Review':
        return <Clock className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };
  
  // Get unique document types
  const documentTypes = [...new Set(allDocuments.map(doc => doc.type))];
  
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
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Document Management</h1>
          <p className="mt-1 text-gray-600">
            Manage and track all shipment documents
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="btn-primary"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Document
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
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <select
              value={documentTypeFilter}
              onChange={(e) => setDocumentTypeFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Document Types</option>
              {documentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Needs Review">Needs Review</option>
              <option value="Pending Review">Pending Review</option>
            </select>
            
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setDocumentTypeFilter('all');
                setStatusFilter('all');
              }}
              className="btn-secondary"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset Filters
            </button>
          </div>
        </div>
      </div>
      
      {/* Documents List */}
      <div className="space-y-4">
        {filteredDocuments.length > 0 ? (
          filteredDocuments.map((doc) => (
            <div 
              key={doc.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Document Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleDocumentExpansion(doc.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <h3 className="text-lg font-medium text-gray-900">{doc.type}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                        {getStatusIcon(doc.status)}
                        <span className="ml-1">{doc.status}</span>
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <span className="font-medium mr-1">Shipment:</span>
                        <span>{doc.shipmentReference}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium mr-1">Number:</span>
                        <span>{doc.number || 'N/A'}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium mr-1">Date:</span>
                        <span>{doc.issueDate ? new Date(doc.issueDate).toLocaleDateString() : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    {expandedDocuments[doc.id] ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
              
              {/* Document Details (Expanded) */}
              {expandedDocuments[doc.id] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-200 p-4 bg-gray-50"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Document Preview */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Document Preview</h4>
                      <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-center h-60">
                        {doc.url ? (
                          <img 
                            src={doc.url} 
                            alt="Document Preview" 
                            className="max-h-full max-w-full object-contain"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/400x300?text=Preview+Not+Available';
                            }}
                          />
                        ) : (
                          <FileText className="w-16 h-16 text-gray-400" />
                        )}
                      </div>
                      
                      <div className="mt-3 flex justify-center space-x-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/shipment/documents/${doc.shipmentId}`)}
                          className="btn-secondary text-sm"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Full Document
                        </button>
                        <a
                          href={doc.url}
                          download={`${doc.type || 'document'}.pdf`}
                          className="btn-primary text-sm"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </a>
                      </div>
                    </div>
                    
                    {/* Document Details */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Document Details</h4>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Document Type:</span>
                            <span className="text-sm font-medium text-gray-900">{doc.type}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Document Number:</span>
                            <span className="text-sm font-medium text-gray-900">{doc.number || 'N/A'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Issue Date:</span>
                            <span className="text-sm font-medium text-gray-900">
                              {doc.issueDate ? new Date(doc.issueDate).toLocaleDateString() : 'N/A'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Shipment:</span>
                            <span className="text-sm font-medium text-gray-900">{doc.shipmentReference}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Supplier:</span>
                            <span className="text-sm font-medium text-gray-900">{doc.supplier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Status:</span>
                            <span className={`text-sm font-medium ${
                              doc.status === 'Verified' ? 'text-green-600' :
                              doc.status === 'Needs Review' ? 'text-yellow-600' :
                              'text-blue-600'
                            }`}>
                              {doc.status}
                            </span>
                          </div>
                        </div>
                        
                        {/* AI Verification Results */}
                        {doc.aiVerified !== undefined && (
                          <div className={`mt-4 pt-4 border-t border-gray-200 ${
                            doc.aiVerified ? 'text-green-700' : 'text-yellow-700'
                          }`}>
                            <div className="flex items-start">
                              <div className="flex-shrink-0">
                                {doc.aiVerified ? (
                                  <CheckCircle className="h-5 w-5 text-green-500" />
                                ) : (
                                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                                )}
                              </div>
                              <div className="ml-3">
                                <h3 className="text-sm font-medium">
                                  AI Verification {doc.aiVerified ? 'Passed' : 'Needs Attention'}
                                </h3>
                                <p className="mt-1 text-sm">{doc.aiNotes}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-lg font-medium text-gray-900 mb-1">No Documents Found</h2>
            <p className="text-gray-500 mb-6">
              {searchTerm || documentTypeFilter !== 'all' || statusFilter !== 'all' ? 
                'No documents match your current filters. Try adjusting your search criteria.' : 
                'There are no documents in the system yet. Upload a document to get started.'}
            </p>
            {!searchTerm && documentTypeFilter === 'all' && statusFilter === 'all' && (
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="btn-primary"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload First Document
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Upload New Document</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowUploadModal(false);
                    setNewDocument({
                      file: null,
                      type: '',
                      number: '',
                      issueDate: new Date().toISOString().split('T')[0]
                    });
                    setSelectedShipment('');
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Shipment
                  </label>
                  <select
                    value={selectedShipment}
                    onChange={(e) => setSelectedShipment(e.target.value)}
                    className="input"
                    required
                  >
                    <option value="">Select shipment...</option>
                    {shipments.map(shipment => (
                      <option key={shipment.id} value={shipment.id}>
                        {shipment.referenceNumber} - {shipment.supplier.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document Type
                  </label>
                  <select
                    value={newDocument.type}
                    onChange={(e) => setNewDocument({...newDocument, type: e.target.value})}
                    className="input"
                    required
                  >
                    <option value="">Select document type...</option>
                    {[
                      'Commercial Invoice',
                      'Packing List',
                      'Bill of Lading',
                      'Air Waybill',
                      'Certificate of Origin',
                      'Dangerous Goods Declaration',
                      'Inspection Certificate',
                      'Insurance Certificate',
                      'Phytosanitary Certificate',
                      'Fumigation Certificate'
                    ].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document Number
                  </label>
                  <input
                    type="text"
                    value={newDocument.number}
                    onChange={(e) => setNewDocument({...newDocument, number: e.target.value})}
                    className="input"
                    placeholder="e.g., INV-2024-1234"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issue Date
                  </label>
                  <input
                    type="date"
                    value={newDocument.issueDate}
                    onChange={(e) => setNewDocument({...newDocument, issueDate: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document File
                  </label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <Paperclip className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileChange}
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        PDF, JPG, PNG up to 10MB
                      </p>
                    </div>
                  </div>
                  {newDocument.file && (
                    <p className="mt-2 text-sm text-gray-600">
                      Selected file: {newDocument.file.name}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowUploadModal(false);
                    setNewDocument({
                      file: null,
                      type: '',
                      number: '',
                      issueDate: new Date().toISOString().split('T')[0]
                    });
                    setSelectedShipment('');
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUploadDocument}
                  disabled={!newDocument.file || !newDocument.type || !newDocument.number || !selectedShipment || isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Document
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

export default DocumentManagement;