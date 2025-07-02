import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Globe, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Loader2, 
  Edit, 
  Save, 
  X, 
  Download, 
  Zap, 
  Upload, 
  Shield, 
  DollarSign, 
  Calendar, 
  Info,
  RefreshCw,
  Paperclip,
  Search,
  ExternalLink
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function CustomsFiling() {
  const { shipmentId } = useParams();
  const navigate = useNavigate();
  const { 
    getShipmentById, 
    updateShipment,
    isLoading 
  } = useShipmentStore();
  
  const [shipment, setShipment] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [customsData, setCustomsData] = useState(null);
  const [isGeneratingDocuments, setIsGeneratingDocuments] = useState(false);
  const [generatedDocuments, setGeneratedDocuments] = useState([]);
  const [showAiInsights, setShowAiInsights] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  
  // Load shipment data
  useEffect(() => {
    if (shipmentId) {
      const shipmentData = getShipmentById(shipmentId);
      if (shipmentData) {
        setShipment(shipmentData);
        setCustomsData(shipmentData.customs);
      }
    }
  }, [shipmentId, getShipmentById]);
  
  // Handle form changes
  const handleInputChange = (field, value) => {
    setCustomsData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  // Save customs data
  const handleSaveCustoms = async () => {
    if (!customsData) return;
    
    try {
      await updateShipment(shipmentId, {
        customs: customsData
      });
      
      // Update local state
      setShipment(prev => ({
        ...prev,
        customs: customsData
      }));
      
      setEditMode(false);
    } catch (error) {
      console.error('Error updating customs data:', error);
    }
  };
  
  // Generate customs documents
  const handleGenerateDocuments = () => {
    setIsGeneratingDocuments(true);
    
    // Simulate document generation
    setTimeout(() => {
      const newDocuments = [
        {
          id: `CUSTOMS-DOC-${Date.now()}-1`,
          name: 'Customs Entry Summary',
          type: 'PDF',
          size: '245 KB',
          url: '#',
          generatedAt: new Date().toISOString()
        },
        {
          id: `CUSTOMS-DOC-${Date.now()}-2`,
          name: 'Harmonized Tariff Schedule',
          type: 'PDF',
          size: '128 KB',
          url: '#',
          generatedAt: new Date().toISOString()
        },
        {
          id: `CUSTOMS-DOC-${Date.now()}-3`,
          name: 'Duty Calculation Worksheet',
          type: 'XLSX',
          size: '56 KB',
          url: '#',
          generatedAt: new Date().toISOString()
        }
      ];
      
      setGeneratedDocuments(newDocuments);
      setIsGeneratingDocuments(false);
      
      // Update customs data
      const updatedCustomsData = {
        ...customsData,
        filingStatus: 'Generated',
        entryNumber: `E-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
        dutyAmount: parseFloat((Math.random() * 5000).toFixed(2)),
        taxAmount: parseFloat((Math.random() * 3000).toFixed(2)),
        otherFees: parseFloat((Math.random() * 1000).toFixed(2))
      };
      
      // Calculate total
      updatedCustomsData.totalCustomsAmount = 
        updatedCustomsData.dutyAmount + 
        updatedCustomsData.taxAmount + 
        updatedCustomsData.otherFees;
      
      setCustomsData(updatedCustomsData);
      
      // Update shipment
      updateShipment(shipmentId, {
        customs: updatedCustomsData
      });
    }, 3000);
  };
  
  // Get AI insights
  const getAiInsights = () => {
    setIsLoadingAi(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const insights = {
        dutyEstimate: {
          amount: parseFloat((Math.random() * 5000).toFixed(2)),
          breakdown: [
            { category: 'Electronics', rate: '2.5%', amount: parseFloat((Math.random() * 2500).toFixed(2)) },
            { category: 'Accessories', rate: '3.1%', amount: parseFloat((Math.random() * 1500).toFixed(2)) },
            { category: 'Other', rate: '1.8%', amount: parseFloat((Math.random() * 1000).toFixed(2)) }
          ]
        },
        complianceChecks: [
          { check: 'Restricted Items', status: 'Passed', notes: 'No restricted items detected' },
          { check: 'Sanctions Screening', status: 'Passed', notes: 'No sanctions issues detected' },
          { check: 'HS Code Validation', status: 'Passed', notes: 'All HS codes are valid and appropriate' }
        ],
        documentRequirements: [
          { document: 'Commercial Invoice', status: 'Verified', required: true },
          { document: 'Packing List', status: 'Verified', required: true },
          { document: 'Bill of Lading', status: shipment.documents.some(d => d.type === 'Bill of Lading') ? 'Verified' : 'Missing', required: true },
          { document: 'Certificate of Origin', status: shipment.documents.some(d => d.type === 'Certificate of Origin') ? 'Verified' : 'Recommended', required: false }
        ],
        recommendations: [
          'File ISF 10+2 at least 24 hours before vessel departure',
          'Verify all HS codes are accurate to avoid customs delays',
          'Ensure all commercial values are declared accurately'
        ]
      };
      
      setAiInsights(insights);
      setShowAiInsights(true);
      setIsLoadingAi(false);
    }, 2000);
  };
  
  // File customs entry
  const handleFileCustomsEntry = () => {
    // Update customs data
    const updatedCustomsData = {
      ...customsData,
      filingStatus: 'Filed'
    };
    
    setCustomsData(updatedCustomsData);
    
    // Update shipment
    updateShipment(shipmentId, {
      customs: updatedCustomsData
    });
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
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Customs Filing</h1>
          <p className="mt-1 text-gray-600">
            Shipment: {shipment.referenceNumber} - {shipment.supplier.name}
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={getAiInsights}
            disabled={isLoadingAi || showAiInsights}
            className="btn-secondary"
          >
            {isLoadingAi ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                AI Insights
              </>
            )}
          </button>
          {editMode ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setEditMode(false);
                  setCustomsData(shipment.customs);
                }}
                className="btn-secondary"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCustoms}
                disabled={isLoading}
                className="btn-primary"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setEditMode(true)}
              className="btn-primary"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Customs Info
            </button>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customs Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Globe className="w-5 h-5 mr-2 text-primary-600" />
                Customs Information
              </h2>
              
              <div className="flex items-center">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  customsData?.filingStatus === 'Filed' ? 'bg-green-100 text-green-800' :
                  customsData?.filingStatus === 'Generated' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {customsData?.filingStatus === 'Filed' ? (
                    <CheckCircle className="w-3 h-3 mr-1" />
                  ) : customsData?.filingStatus === 'Generated' ? (
                    <FileText className="w-3 h-3 mr-1" />
                  ) : (
                    <AlertCircle className="w-3 h-3 mr-1" />
                  )}
                  {customsData?.filingStatus || 'Not Filed'}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Broker Information */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Broker Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Customs Broker
                      </label>
                      {editMode ? (
                        <input
                          type="text"
                          className="input"
                          value={customsData?.brokerName || ''}
                          onChange={(e) => handleInputChange('brokerName', e.target.value)}
                        />
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          {customsData?.brokerName || 'Not specified'}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Broker Reference
                      </label>
                      {editMode ? (
                        <input
                          type="text"
                          className="input"
                          value={customsData?.brokerReference || ''}
                          onChange={(e) => handleInputChange('brokerReference', e.target.value)}
                        />
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          {customsData?.brokerReference || 'Not specified'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Entry Information */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Entry Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Entry Type
                      </label>
                      {editMode ? (
                        <select
                          className="input"
                          value={customsData?.entryType || 'Formal'}
                          onChange={(e) => handleInputChange('entryType', e.target.value)}
                        >
                          <option value="Formal">Formal</option>
                          <option value="Informal">Informal</option>
                          <option value="TIB">Temporary Import Bond (TIB)</option>
                          <option value="Warehouse">Warehouse</option>
                          <option value="FTZ">Foreign Trade Zone (FTZ)</option>
                        </select>
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          {customsData?.entryType || 'Not specified'}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Entry Number
                      </label>
                      {editMode ? (
                        <input
                          type="text"
                          className="input"
                          value={customsData?.entryNumber || ''}
                          onChange={(e) => handleInputChange('entryNumber', e.target.value)}
                        />
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          {customsData?.entryNumber || 'Not assigned yet'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Duty and Tax Information */}
                <div className="md:col-span-2">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Duty and Tax Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Duty Amount
                      </label>
                      {editMode ? (
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                          </span>
                          <input
                            type="number"
                            className="input pl-7"
                            step="0.01"
                            min="0"
                            value={customsData?.dutyAmount || 0}
                            onChange={(e) => handleInputChange('dutyAmount', parseFloat(e.target.value))}
                          />
                        </div>
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          ${customsData?.dutyAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tax Amount
                      </label>
                      {editMode ? (
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                          </span>
                          <input
                            type="number"
                            className="input pl-7"
                            step="0.01"
                            min="0"
                            value={customsData?.taxAmount || 0}
                            onChange={(e) => handleInputChange('taxAmount', parseFloat(e.target.value))}
                          />
                        </div>
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          ${customsData?.taxAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Other Fees
                      </label>
                      {editMode ? (
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                          </span>
                          <input
                            type="number"
                            className="input pl-7"
                            step="0.01"
                            min="0"
                            value={customsData?.otherFees || 0}
                            onChange={(e) => handleInputChange('otherFees', parseFloat(e.target.value))}
                          />
                        </div>
                      ) : (
                        <p className="text-sm text-gray-900 p-2 bg-gray-50 rounded-md">
                          ${customsData?.otherFees?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {/* Total Customs Amount */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Total Customs Amount:</span>
                      <span className="text-lg font-bold text-gray-900">
                        ${(
                          (customsData?.dutyAmount || 0) + 
                          (customsData?.taxAmount || 0) + 
                          (customsData?.otherFees || 0)
                        ).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                {customsData?.filingStatus === 'Not Filed' && (
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={handleGenerateDocuments}
                      disabled={isGeneratingDocuments}
                      className="btn-primary"
                    >
                      {isGeneratingDocuments ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <FileText className="w-4 h-4 mr-2" />
                          Generate Customs Documents
                        </>
                      )}
                    </button>
                  </div>
                )}
                
                {customsData?.filingStatus === 'Generated' && (
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={handleFileCustomsEntry}
                      className="btn-primary"
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      File Customs Entry
                    </button>
                  </div>
                )}
                
                {customsData?.filingStatus === 'Filed' && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800">Customs Entry Filed</h3>
                        <div className="mt-2 text-sm text-green-700">
                          <p>Customs entry has been successfully filed. Entry number: {customsData.entryNumber}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Generated Documents */}
          {generatedDocuments.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mt-6">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-primary-600" />
                  Generated Customs Documents
                </h2>
              </div>
              
              <div className="p-4">
                <div className="space-y-3">
                  {generatedDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                          <p className="text-xs text-gray-500">
                            {doc.type} • {doc.size} • Generated {new Date(doc.generatedAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          type="button"
                          className="text-primary-600 hover:text-primary-800"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Compliance Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-primary-600" />
                Compliance Information
              </h2>
            </div>
            
            <div className="p-4">
              <div className="space-y-4">
                {/* Compliance Status */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Compliance Status</h3>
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
                </div>
                
                {/* Required Documents */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Required Documents</h3>
                  <ul className="space-y-2">
                    {shipment.compliance.requiredDocuments.map((doc, index) => (
                      <li key={index} className="flex items-center">
                        {shipment.documents.some(d => d.type === doc) ? (
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                        )}
                        <span className="text-sm text-gray-900">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Missing Documents */}
                {shipment.compliance.missingDocuments.length > 0 && (
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <AlertCircle className="h-5 w-5 text-yellow-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-yellow-800">Missing Documents</h3>
                        <div className="mt-2 text-sm text-yellow-700">
                          <ul className="list-disc list-inside">
                            {shipment.compliance.missingDocuments.map((doc, index) => (
                              <li key={index}>{doc}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Risk Assessment */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Risk Assessment</h3>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Risk Score:</span>
                      <span className={`text-sm font-medium ${
                        shipment.compliance.aiRiskScore < 30 ? 'text-green-600' :
                        shipment.compliance.aiRiskScore < 70 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {shipment.compliance.aiRiskScore}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          shipment.compliance.aiRiskScore < 30 ? 'bg-green-500' :
                          shipment.compliance.aiRiskScore < 70 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`} 
                        style={{ width: `${shipment.compliance.aiRiskScore}%` }}
                      ></div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      <span className="font-medium">Risk Level:</span> {shipment.compliance.aiRiskLevel}
                    </div>
                    {shipment.compliance.aiRiskNotes && (
                      <div className="mt-2 text-sm text-gray-600">
                        <span className="font-medium">Notes:</span> {shipment.compliance.aiRiskNotes}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Restricted Items */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Restricted Items</h3>
                  <div className={`p-3 rounded-lg ${
                    shipment.compliance.restrictedItems ? 'bg-red-50' : 'bg-green-50'
                  }`}>
                    <div className="flex items-center">
                      {shipment.compliance.restrictedItems ? (
                        <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      )}
                      <span className="text-sm font-medium">
                        {shipment.compliance.restrictedItems ? 'Contains restricted items' : 'No restricted items'}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Licenses Required */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Licenses Required</h3>
                  <div className={`p-3 rounded-lg ${
                    shipment.compliance.licensesRequired ? 'bg-yellow-50' : 'bg-green-50'
                  }`}>
                    <div className="flex items-center">
                      {shipment.compliance.licensesRequired ? (
                        <AlertCircle className="w-5 h-5 text-yellow-500 mr-2" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      )}
                      <span className="text-sm font-medium">
                        {shipment.compliance.licensesRequired ? 'Licenses required' : 'No licenses required'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Helpful Resources */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mt-6">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Info className="w-5 h-5 mr-2 text-primary-600" />
                Helpful Resources
              </h2>
            </div>
            
            <div className="p-4">
              <ul className="space-y-3">
                <li>
                  <a 
                    href="#" 
                    className="flex items-center text-primary-600 hover:text-primary-800"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    <span className="text-sm">Harmonized Tariff Schedule</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="flex items-center text-primary-600 hover:text-primary-800"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    <span className="text-sm">Customs Regulations Guide</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="flex items-center text-primary-600 hover:text-primary-800"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    <span className="text-sm">Import Requirements Checklist</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="flex items-center text-primary-600 hover:text-primary-800"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    <span className="text-sm">Duty Calculator</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* AI Insights Panel */}
      {showAiInsights && aiInsights && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 border-l-4 border-l-primary-500 mt-6 overflow-hidden"
        >
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-primary-600" />
              AI Customs Insights
            </h2>
            
            <button
              type="button"
              onClick={() => setShowAiInsights(false)}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Duty Estimate */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <DollarSign className="w-4 h-4 mr-1 text-primary-600" />
                  Duty Estimate
                </h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-center mb-3">
                    <span className="text-2xl font-bold text-gray-900">
                      ${aiInsights.dutyEstimate.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {aiInsights.dutyEstimate.breakdown.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.category} ({item.rate})</span>
                        <span className="font-medium text-gray-900">${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Compliance Checks */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <Shield className="w-4 h-4 mr-1 text-primary-600" />
                  Compliance Checks
                </h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <ul className="space-y-2">
                    {aiInsights.complianceChecks.map((check, index) => (
                      <li key={index} className="flex items-start">
                        {check.status === 'Passed' ? (
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-gray-900">{check.check}</p>
                          <p className="text-xs text-gray-600">{check.notes}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Document Requirements */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <FileText className="w-4 h-4 mr-1 text-primary-600" />
                  Document Requirements
                </h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <ul className="space-y-2">
                    {aiInsights.documentRequirements.map((doc, index) => (
                      <li key={index} className="flex items-start">
                        {doc.status === 'Verified' ? (
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                        ) : doc.status === 'Missing' ? (
                          <AlertCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5" />
                        ) : (
                          <Info className="w-4 h-4 text-blue-500 mr-2 mt-0.5" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {doc.document}
                            {doc.required && <span className="text-red-500 ml-1">*</span>}
                          </p>
                          <p className="text-xs text-gray-600">{doc.status}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Recommendations */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                <Zap className="w-4 h-4 mr-1 text-primary-600" />
                Recommendations
              </h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <ul className="space-y-2">
                  {aiInsights.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                      <Zap className="w-4 h-4 text-blue-500 mr-2 mt-0.5" />
                      <span className="text-sm text-blue-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default CustomsFiling;