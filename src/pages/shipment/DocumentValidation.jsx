import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import { 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Eye, 
  Download, 
  Zap, 
  Loader2, 
  ArrowLeft, 
  ArrowRight,
  Search,
  Edit,
  Save,
  X,
  Upload,
  RefreshCw,
  Paperclip,
  Info,
  RotateCw,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

// Set up the PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function DocumentValidation() {
  const { shipmentId } = useParams();
  const navigate = useNavigate();
  const { 
    getShipmentById, 
    getDocumentsByShipmentId,
    updateShipment,
    addDocumentToShipment,
    verifyDocumentWithAI,
    isLoading 
  } = useShipmentStore();
  
  const [shipment, setShipment] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [rotation, setRotation] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editedDocument, setEditedDocument] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocument, setNewDocument] = useState({
    file: null,
    type: '',
    number: '',
    issueDate: new Date().toISOString().split('T')[0]
  });
  const [aiExtractedData, setAiExtractedData] = useState(null);
  const [showAiData, setShowAiData] = useState(false);
  
  // Load shipment and documents
  useEffect(() => {
    if (shipmentId) {
      const shipmentData = getShipmentById(shipmentId);
      if (shipmentData) {
        setShipment(shipmentData);
        const docs = getDocumentsByShipmentId(shipmentId);
        setDocuments(docs);
        if (docs.length > 0 && !selectedDocument) {
          setSelectedDocument(docs[0]);
        }
      }
    }
  }, [shipmentId, getShipmentById, getDocumentsByShipmentId]);
  
  // Document loaded handler
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };
  
  // Change page
  const changePage = (offset) => {
    setPageNumber(prevPageNumber => {
      const newPageNumber = prevPageNumber + offset;
      return newPageNumber >= 1 && newPageNumber <= numPages ? newPageNumber : prevPageNumber;
    });
  };
  
  // Zoom controls
  const zoomIn = () => {
    setScale(prevScale => Math.min(prevScale + 0.2, 3.0));
  };
  
  const zoomOut = () => {
    setScale(prevScale => Math.max(prevScale - 0.2, 0.6));
  };
  
  // Rotate document
  const rotateDocument = () => {
    setRotation(prevRotation => (prevRotation + 90) % 360);
  };
  
  // Handle document selection
  const handleSelectDocument = (doc) => {
    setSelectedDocument(doc);
    setPageNumber(1);
    setScale(1.0);
    setRotation(0);
    setShowAiData(false);
  };
  
  // Verify document with AI
  const handleVerifyDocument = async () => {
    if (!selectedDocument) return;
    
    setIsVerifying(true);
    
    try {
      // Simulate AI extraction
      setTimeout(() => {
        // Generate mock extracted data based on document type
        const extractedData = generateMockExtractedData(selectedDocument.type);
        setAiExtractedData(extractedData);
        setShowAiData(true);
        
        // Verify the document
        verifyDocumentWithAI(shipmentId, selectedDocument.id);
        
        // Update the local state
        setDocuments(prevDocs => 
          prevDocs.map(doc => 
            doc.id === selectedDocument.id ? 
            { 
              ...doc, 
              status: Math.random() > 0.2 ? 'Verified' : 'Needs Review',
              aiVerified: Math.random() > 0.2,
              aiNotes: Math.random() > 0.2 ? 
                'Document verified successfully. All information matches shipment details.' : 
                'Potential discrepancies detected. Please review document manually.'
            } : doc
          )
        );
        
        setSelectedDocument(prevDoc => 
          prevDoc ? {
            ...prevDoc,
            status: Math.random() > 0.2 ? 'Verified' : 'Needs Review',
            aiVerified: Math.random() > 0.2,
            aiNotes: Math.random() > 0.2 ? 
              'Document verified successfully. All information matches shipment details.' : 
              'Potential discrepancies detected. Please review document manually.'
          } : null
        );
        
        setIsVerifying(false);
      }, 2000);
    } catch (error) {
      console.error('Error verifying document:', error);
      setIsVerifying(false);
    }
  };
  
  // Generate mock extracted data
  const generateMockExtractedData = (documentType) => {
    switch (documentType) {
      case 'Commercial Invoice':
        return {
          invoiceNumber: `INV-${Math.floor(Math.random() * 10000)}`,
          issueDate: new Date().toISOString().split('T')[0],
          seller: shipment?.supplier?.name || 'Unknown Supplier',
          buyer: 'Landmark Corporation',
          totalAmount: shipment?.items?.reduce((sum, item) => sum + item.totalValue, 0).toFixed(2) || '0.00',
          currency: 'USD',
          items: shipment?.items?.map(item => ({
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitValue.toFixed(2),
            totalPrice: item.totalValue.toFixed(2)
          })) || [],
          matchesShipment: Math.random() > 0.2
        };
      case 'Packing List':
        return {
          packingListNumber: `PL-${Math.floor(Math.random() * 10000)}`,
          issueDate: new Date().toISOString().split('T')[0],
          shipper: shipment?.supplier?.name || 'Unknown Supplier',
          consignee: 'Landmark Corporation',
          totalPackages: shipment?.shipmentDetails?.palletCount || 0,
          totalWeight: shipment?.shipmentDetails?.totalWeight || 0,
          weightUnit: shipment?.shipmentDetails?.weightUnit || 'kg',
          items: shipment?.items?.map(item => ({
            description: item.description,
            quantity: item.quantity,
            weight: item.weight,
            dimensions: item.dimensions
          })) || [],
          matchesShipment: Math.random() > 0.2
        };
      case 'Bill of Lading':
        return {
          blNumber: `BL-${Math.floor(Math.random() * 10000)}`,
          issueDate: new Date().toISOString().split('T')[0],
          shipper: shipment?.supplier?.name || 'Unknown Supplier',
          consignee: 'Landmark Corporation',
          vessel: 'EXAMPLE VESSEL',
          voyageNumber: `V${Math.floor(Math.random() * 1000)}`,
          portOfLoading: shipment?.origin?.port || 'Unknown Port',
          portOfDischarge: shipment?.destination?.port || 'Unknown Port',
          packages: shipment?.shipmentDetails?.palletCount || 0,
          weight: shipment?.shipmentDetails?.totalWeight || 0,
          weightUnit: shipment?.shipmentDetails?.weightUnit || 'kg',
          matchesShipment: Math.random() > 0.2
        };
      case 'Certificate of Origin':
        return {
          certificateNumber: `CO-${Math.floor(Math.random() * 10000)}`,
          issueDate: new Date().toISOString().split('T')[0],
          exporter: shipment?.supplier?.name || 'Unknown Supplier',
          importer: 'Landmark Corporation',
          countryOfOrigin: shipment?.items?.[0]?.countryOfOrigin || 'Unknown',
          products: shipment?.items?.map(item => item.description).join(', ') || '',
          matchesShipment: Math.random() > 0.2
        };
      default:
        return {
          documentNumber: `DOC-${Math.floor(Math.random() * 10000)}`,
          issueDate: new Date().toISOString().split('T')[0],
          matchesShipment: Math.random() > 0.2
        };
    }
  };
  
  // Handle edit document
  const handleEditDocument = () => {
    setEditedDocument({
      ...selectedDocument,
      type: selectedDocument.type,
      number: selectedDocument.number,
      issueDate: selectedDocument.issueDate ? new Date(selectedDocument.issueDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    });
    setEditMode(true);
  };
  
  // Save edited document
  const handleSaveDocument = async () => {
    if (!editedDocument) return;
    
    try {
      // Update the document in the shipment
      const updatedShipment = await updateShipment(shipmentId, {
        documents: documents.map(doc => 
          doc.id === editedDocument.id ? 
          { ...doc, type: editedDocument.type, number: editedDocument.number, issueDate: new Date(editedDocument.issueDate).toISOString() } : 
          doc
        )
      });
      
      // Update local state
      setDocuments(updatedShipment.documents);
      setSelectedDocument(updatedShipment.documents.find(doc => doc.id === editedDocument.id));
      setEditMode(false);
      setEditedDocument(null);
    } catch (error) {
      console.error('Error updating document:', error);
    }
  };
  
  // Cancel edit
  const handleCancelEdit = () => {
    setEditMode(false);
    setEditedDocument(null);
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
    if (!newDocument.file || !newDocument.type || !newDocument.number) return;
    
    try {
      // Add the document to the shipment
      await addDocumentToShipment(shipmentId, {
        type: newDocument.type,
        number: newDocument.number,
        issueDate: new Date(newDocument.issueDate).toISOString(),
        url: URL.createObjectURL(newDocument.file)
      });
      
      // Refresh the documents
      const updatedShipment = getShipmentById(shipmentId);
      setDocuments(updatedShipment.documents);
      
      // Reset form and close modal
      setNewDocument({
        file: null,
        type: '',
        number: '',
        issueDate: new Date().toISOString().split('T')[0]
      });
      setShowUploadModal(false);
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
        return <Eye className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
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
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Document Validation</h1>
          <p className="mt-1 text-gray-600">
            Shipment: {shipment.referenceNumber} - {shipment.supplier.name}
          </p>
        </div>
        
        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="btn-primary"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload New Document
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Document List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Documents</h2>
              <p className="text-sm text-gray-500 mt-1">
                {documents.length} document{documents.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="divide-y divide-gray-200 max-h-[calc(100vh-300px)] overflow-y-auto">
              {documents.length > 0 ? (
                documents.map((doc) => (
                  <div 
                    key={doc.id}
                    className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedDocument?.id === doc.id ? 'bg-primary-50 border-l-4 border-primary-600' : ''
                    }`}
                    onClick={() => handleSelectDocument(doc)}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <FileText className={`w-5 h-5 ${
                          selectedDocument?.id === doc.id ? 'text-primary-600' : 'text-gray-400'
                        }`} />
                      </div>
                      <div className="ml-3 flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {doc.type || 'Unnamed Document'}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {doc.number || 'No reference number'}
                        </p>
                        <div className="mt-1 flex items-center">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(doc.status)}`}>
                            {getStatusIcon(doc.status)}
                            <span className="ml-1">{doc.status}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-gray-900">No documents</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Upload documents to begin validation
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Document Viewer */}
        <div className="lg:col-span-3">
          {selectedDocument ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Document Header */}
              <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-medium text-gray-900 flex items-center">
                    {editMode ? (
                      <input
                        type="text"
                        className="input py-1"
                        value={editedDocument.type}
                        onChange={(e) => setEditedDocument({...editedDocument, type: e.target.value})}
                      />
                    ) : (
                      <>
                        <FileText className="w-5 h-5 mr-2 text-primary-600" />
                        {selectedDocument.type || 'Unnamed Document'}
                      </>
                    )}
                  </h2>
                  <div className="flex items-center mt-1">
                    {editMode ? (
                      <input
                        type="text"
                        className="input py-1 text-sm"
                        value={editedDocument.number}
                        onChange={(e) => setEditedDocument({...editedDocument, number: e.target.value})}
                        placeholder="Document number"
                      />
                    ) : (
                      <p className="text-sm text-gray-500">
                        {selectedDocument.number || 'No reference number'} • 
                        {selectedDocument.issueDate ? 
                          ` Issued: ${new Date(selectedDocument.issueDate).toLocaleDateString()}` : 
                          ' No issue date'}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="mt-3 sm:mt-0 flex items-center space-x-2">
                  {editMode ? (
                    <>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="btn-secondary text-sm"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveDocument}
                        className="btn-primary text-sm"
                      >
                        <Save className="w-4 h-4 mr-1" />
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleEditDocument}
                        className="btn-secondary text-sm"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={handleVerifyDocument}
                        disabled={isVerifying}
                        className="btn-primary text-sm"
                      >
                        {isVerifying ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 mr-1" />
                            Verify with AI
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>
              
              {/* Document Viewer */}
              <div className="p-4 bg-gray-100 min-h-[500px] flex flex-col">
                {/* Document Toolbar */}
                <div className="bg-white p-2 rounded-lg shadow-sm mb-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => changePage(-1)}
                      disabled={pageNumber <= 1}
                      className={`p-1 rounded hover:bg-gray-100 ${pageNumber <= 1 ? 'text-gray-300' : 'text-gray-600'}`}
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm text-gray-600">
                      Page {pageNumber} of {numPages || '?'}
                    </span>
                    <button
                      type="button"
                      onClick={() => changePage(1)}
                      disabled={!numPages || pageNumber >= numPages}
                      className={`p-1 rounded hover:bg-gray-100 ${!numPages || pageNumber >= numPages ? 'text-gray-300' : 'text-gray-600'}`}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={zoomOut}
                      className="p-1 rounded hover:bg-gray-100 text-gray-600"
                    >
                      <ZoomOut className="w-5 h-5" />
                    </button>
                    <span className="text-sm text-gray-600">
                      {Math.round(scale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={zoomIn}
                      className="p-1 rounded hover:bg-gray-100 text-gray-600"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={rotateDocument}
                      className="p-1 rounded hover:bg-gray-100 text-gray-600"
                    >
                      <RotateCw className="w-5 h-5" />
                    </button>
                    <a
                      href={selectedDocument.url}
                      download={`${selectedDocument.type || 'document'}.pdf`}
                      className="p-1 rounded hover:bg-gray-100 text-gray-600"
                    >
                      <Download className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                {/* PDF Viewer */}
                <div className="flex-1 overflow-auto flex items-center justify-center bg-gray-800 rounded-lg">
                  {selectedDocument.url && selectedDocument.url.endsWith('.pdf') ? (
                    <Document
                      file={selectedDocument.url}
                      onLoadSuccess={onDocumentLoadSuccess}
                      loading={
                        <div className="flex items-center justify-center h-full">
                          <Loader2 className="w-8 h-8 text-white animate-spin" />
                        </div>
                      }
                      error={
                        <div className="flex flex-col items-center justify-center h-full text-white">
                          <AlertCircle className="w-12 h-12 mb-2" />
                          <p>Failed to load PDF document</p>
                        </div>
                      }
                    >
                      <Page 
                        pageNumber={pageNumber} 
                        scale={scale}
                        rotate={rotation}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </Document>
                  ) : selectedDocument.url && (selectedDocument.url.endsWith('.jpg') || selectedDocument.url.endsWith('.jpeg') || selectedDocument.url.endsWith('.png')) ? (
                    <div className="flex items-center justify-center h-full">
                      <img 
                        src={selectedDocument.url} 
                        alt="Document" 
                        style={{ 
                          transform: `scale(${scale}) rotate(${rotation}deg)`,
                          maxHeight: '100%',
                          maxWidth: '100%'
                        }}
                        className="transition-transform duration-200"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-white">
                      <FileText className="w-12 h-12 mb-2" />
                      <p>Document preview not available</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* AI Verification Results */}
              {selectedDocument.aiNotes && (
                <div className={`p-4 border-t border-gray-200 ${
                  selectedDocument.aiVerified ? 'bg-green-50' : 'bg-yellow-50'
                }`}>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      {selectedDocument.aiVerified ? (
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-yellow-400" />
                      )}
                    </div>
                    <div className="ml-3">
                      <h3 className={`text-sm font-medium ${
                        selectedDocument.aiVerified ? 'text-green-800' : 'text-yellow-800'
                      }`}>
                        AI Verification {selectedDocument.aiVerified ? 'Successful' : 'Needs Attention'}
                      </h3>
                      <div className={`mt-2 text-sm ${
                        selectedDocument.aiVerified ? 'text-green-700' : 'text-yellow-700'
                      }`}>
                        <p>{selectedDocument.aiNotes}</p>
                      </div>
                      {showAiData && aiExtractedData && (
                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => setShowAiData(!showAiData)}
                            className={`text-sm font-medium ${
                              selectedDocument.aiVerified ? 'text-green-800' : 'text-yellow-800'
                            } hover:underline flex items-center`}
                          >
                            {showAiData ? (
                              <>
                                <X className="w-4 h-4 mr-1" />
                                Hide Extracted Data
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4 mr-1" />
                                View Extracted Data
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              {/* AI Extracted Data */}
              {showAiData && aiExtractedData && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 border-t border-gray-200 bg-white"
                >
                  <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <Zap className="w-4 h-4 mr-1 text-primary-600" />
                    AI Extracted Data
                  </h3>
                  
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(aiExtractedData).map(([key, value]) => {
                        // Skip the items array and matchesShipment flag
                        if (key === 'items' || key === 'matchesShipment') return null;
                        
                        return (
                          <div key={key} className="flex justify-between">
                            <span className="text-sm text-gray-600 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').toLowerCase()}:
                            </span>
                            <span className="text-sm font-medium text-gray-900">
                              {value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    
                    {aiExtractedData.items && aiExtractedData.items.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-xs font-medium text-gray-700 mb-2">Items</h4>
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                              <tr>
                                {Object.keys(aiExtractedData.items[0]).map((header) => (
                                  <th 
                                    key={header} 
                                    className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                  >
                                    {header.replace(/([A-Z])/g, ' $1').toLowerCase()}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {aiExtractedData.items.map((item, index) => (
                                <tr key={index}>
                                  {Object.values(item).map((value, i) => (
                                    <td key={i} className="px-3 py-2 text-xs text-gray-900">
                                      {value}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    <div className="mt-4 pt-3 border-t border-gray-200">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${
                          aiExtractedData.matchesShipment ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                        <span className={`text-sm font-medium ${
                          aiExtractedData.matchesShipment ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {aiExtractedData.matchesShipment ? 
                            'Document matches shipment data' : 
                            'Discrepancies detected between document and shipment data'}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-lg font-medium text-gray-900 mb-1">No Document Selected</h2>
              <p className="text-gray-500 mb-6">
                Select a document from the list or upload a new one to begin validation
              </p>
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="btn-primary"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Document
              </button>
            </div>
          )}
        </div>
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
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document Type
                  </label>
                  <select
                    className="input"
                    value={newDocument.type}
                    onChange={(e) => setNewDocument({...newDocument, type: e.target.value})}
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
                    className="input"
                    placeholder="e.g., INV-2024-1234"
                    value={newDocument.number}
                    onChange={(e) => setNewDocument({...newDocument, number: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issue Date
                  </label>
                  <input
                    type="date"
                    className="input"
                    value={newDocument.issueDate}
                    onChange={(e) => setNewDocument({...newDocument, issueDate: e.target.value})}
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
                  onClick={() => setShowUploadModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUploadDocument}
                  disabled={!newDocument.file || !newDocument.type || !newDocument.number}
                  className="btn-primary"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Document
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default DocumentValidation;