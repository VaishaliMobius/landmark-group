import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Globe, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  Download, 
  Package, 
  Calendar, 
  DollarSign, 
  Clock, 
  Truck,
  ArrowRight,
  Loader2,
  BarChart3,
  RefreshCw,
  Shield,
  Zap,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import useShipmentStore from '../../stores/shipmentStore';

function CustomsManagement() {
  const navigate = useNavigate();
  const { shipments, isLoading } = useShipmentStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [timeframeFilter, setTimeframeFilter] = useState('all');
  const [filteredShipments, setFilteredShipments] = useState([]);
  const [expandedShipment, setExpandedShipment] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter shipments based on search and filters
  useEffect(() => {
    let filtered = [...shipments];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(shipment => 
        shipment.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.origin.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.destination.country.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(shipment => 
        shipment.customs.filingStatus === statusFilter
      );
    }
    
    // Apply country filter
    if (countryFilter !== 'all') {
      filtered = filtered.filter(shipment => 
        shipment.origin.country === countryFilter || 
        shipment.destination.country === countryFilter
      );
    }
    
    // Apply timeframe filter
    if (timeframeFilter !== 'all') {
      const now = new Date();
      let cutoffDate = new Date();
      
      switch (timeframeFilter) {
        case 'today':
          cutoffDate.setDate(now.getDate() - 1);
          break;
        case 'week':
          cutoffDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          cutoffDate.setMonth(now.getMonth() - 1);
          break;
        case 'quarter':
          cutoffDate.setMonth(now.getMonth() - 3);
          break;
      }
      
      filtered = filtered.filter(shipment => 
        new Date(shipment.createdAt) >= cutoffDate
      );
    }
    
    setFilteredShipments(filtered);
  }, [shipments, searchTerm, statusFilter, countryFilter, timeframeFilter]);
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Toggle shipment expansion
  const toggleShipmentExpansion = (shipmentId) => {
    setExpandedShipment(expandedShipment === shipmentId ? null : shipmentId);
  };
  
  // Get filing status badge color
  const getFilingStatusColor = (status) => {
    switch (status) {
      case 'Filed':
        return 'bg-green-100 text-green-800';
      case 'Generated':
        return 'bg-blue-100 text-blue-800';
      case 'Not Filed':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get filing status icon
  const getFilingStatusIcon = (status) => {
    switch (status) {
      case 'Filed':
        return <CheckCircle className="w-4 h-4" />;
      case 'Generated':
        return <FileText className="w-4 h-4" />;
      case 'Not Filed':
        return <Clock className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };
  
  // Get unique countries from shipments
  const countries = [...new Set([
    ...shipments.map(s => s.origin.country),
    ...shipments.map(s => s.destination.country)
  ])].sort();
  
  // Calculate customs metrics
  const calculateCustomsMetrics = () => {
    const totalShipments = shipments.length;
    const filedShipments = shipments.filter(s => s.customs.filingStatus === 'Filed').length;
    const generatedShipments = shipments.filter(s => s.customs.filingStatus === 'Generated').length;
    const notFiledShipments = shipments.filter(s => s.customs.filingStatus === 'Not Filed').length;
    
    const totalDuty = shipments.reduce((sum, s) => sum + (s.customs.dutyAmount || 0), 0);
    const totalTax = shipments.reduce((sum, s) => sum + (s.customs.taxAmount || 0), 0);
    const totalFees = shipments.reduce((sum, s) => sum + (s.customs.otherFees || 0), 0);
    const totalCustomsAmount = totalDuty + totalTax + totalFees;
    
    return {
      totalShipments,
      filedShipments,
      generatedShipments,
      notFiledShipments,
      filingRate: totalShipments > 0 ? (filedShipments / totalShipments) * 100 : 0,
      totalDuty,
      totalTax,
      totalFees,
      totalCustomsAmount
    };
  };
  
  const metrics = calculateCustomsMetrics();
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customs Management</h1>
          <p className="mt-2 text-gray-600">Manage customs filings, duties, and compliance across all shipments</p>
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
                Refresh
              </>
            )}
          </button>
          <button
            type="button"
            className="btn-primary"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Customs Analytics
          </button>
        </div>
      </div>
      
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-500">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Filing Rate</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.filingRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-500">{metrics.filedShipments} of {metrics.totalShipments} shipments</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-500">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Duty & Tax</p>
              <p className="text-2xl font-bold text-gray-900">${metrics.totalCustomsAmount.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Across all shipments</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-amber-500">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Filings</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.notFiledShipments}</p>
              <p className="text-xs text-gray-500">Shipments awaiting filing</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-500">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Compliance Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {shipments.length > 0 ? 
                  (shipments.filter(s => s.compliance.status === 'Compliant').length / shipments.length * 100).toFixed(1) : 
                  0}%
              </p>
              <p className="text-xs text-gray-500">Overall customs compliance</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search shipments..."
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
              <option value="all">All Filing Status</option>
              <option value="Filed">Filed</option>
              <option value="Generated">Generated</option>
              <option value="Not Filed">Not Filed</option>
            </select>
            
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Countries</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
            
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary"
            >
              <Filter className="w-4 h-4 mr-2" />
              {showFilters ? 'Hide Filters' : 'More Filters'}
            </button>
          </div>
        </div>
        
        {/* Advanced Filters */}
        {showFilters && (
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
                  Timeframe
                </label>
                <select
                  value={timeframeFilter}
                  onChange={(e) => setTimeframeFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duty Amount
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    min="0"
                    className="input w-full"
                    placeholder="Min"
                  />
                  <input
                    type="number"
                    min="0"
                    className="input w-full"
                    placeholder="Max"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Entry Type
                </label>
                <select className="input">
                  <option value="all">All Types</option>
                  <option value="Formal">Formal</option>
                  <option value="Informal">Informal</option>
                  <option value="TIB">Temporary Import Bond (TIB)</option>
                  <option value="Warehouse">Warehouse</option>
                  <option value="FTZ">Foreign Trade Zone (FTZ)</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setCountryFilter('all');
                  setTimeframeFilter('all');
                }}
                className="btn-secondary"
              >
                Reset All Filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Shipments List */}
      <div className="space-y-4">
        {filteredShipments.length > 0 ? (
          filteredShipments.map((shipment) => (
            <div 
              key={shipment.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Shipment Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleShipmentExpansion(shipment.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{shipment.referenceNumber}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getFilingStatusColor(shipment.customs.filingStatus)}`}>
                        {getFilingStatusIcon(shipment.customs.filingStatus)}
                        <span className="ml-1">{shipment.customs.filingStatus}</span>
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Package className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Supplier: {shipment.supplier.name}</span>
                      </div>
                      <div className="flex items-center">
                        <Globe className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Origin: {shipment.origin.country}</span>
                      </div>
                      <div className="flex items-center">
                        <Globe className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Destination: {shipment.destination.country}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                        <span>ETA: {new Date(shipment.shipmentDetails.estimatedArrival).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    {expandedShipment === shipment.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
              
              {/* Shipment Details (Expanded) */}
              {expandedShipment === shipment.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-200 p-4 bg-gray-50"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Customs Information */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Customs Information</h4>
                      <div className="bg-white p-3 rounded-lg border border-gray-200">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Broker:</span>
                            <span className="text-sm font-medium text-gray-900">{shipment.customs.brokerName || 'Not assigned'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Entry Type:</span>
                            <span className="text-sm font-medium text-gray-900">{shipment.customs.entryType || 'Not specified'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Entry Number:</span>
                            <span className="text-sm font-medium text-gray-900">{shipment.customs.entryNumber || 'Not assigned'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Filing Status:</span>
                            <span className={`text-sm font-medium ${
                              shipment.customs.filingStatus === 'Filed' ? 'text-green-600' :
                              shipment.customs.filingStatus === 'Generated' ? 'text-blue-600' :
                              'text-amber-600'
                            }`}>
                              {shipment.customs.filingStatus}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Duty and Tax Information */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Duty and Tax Information</h4>
                      <div className="bg-white p-3 rounded-lg border border-gray-200">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Duty Amount:</span>
                            <span className="text-sm font-medium text-gray-900">
                              ${shipment.customs.dutyAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Tax Amount:</span>
                            <span className="text-sm font-medium text-gray-900">
                              ${shipment.customs.taxAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Other Fees:</span>
                            <span className="text-sm font-medium text-gray-900">
                              ${shipment.customs.otherFees?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                            </span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-gray-200">
                            <span className="text-sm font-medium text-gray-700">Total Customs Amount:</span>
                            <span className="text-sm font-medium text-gray-900">
                              ${(
                                (shipment.customs.dutyAmount || 0) + 
                                (shipment.customs.taxAmount || 0) + 
                                (shipment.customs.otherFees || 0)
                              ).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Compliance Status */}
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Compliance Status</h4>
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
                      
                      {shipment.compliance.missingDocuments.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm font-medium text-gray-700">Missing Documents:</p>
                          <ul className="mt-1 text-sm text-gray-600">
                            {shipment.compliance.missingDocuments.map((doc, index) => (
                              <li key={index} className="flex items-center">
                                <AlertCircle className="w-3 h-3 text-red-500 mr-1" />
                                {doc}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="mt-4 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/shipment/customs/${shipment.id}`);
                      }}
                      className="btn-primary"
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Manage Customs
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-lg font-medium text-gray-900 mb-1">No Shipments Found</h2>
            <p className="text-gray-500 mb-6">
              {searchTerm || statusFilter !== 'all' || countryFilter !== 'all' || timeframeFilter !== 'all' ? 
                'No shipments match your current filters. Try adjusting your search criteria.' : 
                'There are no shipments in the system yet.'}
            </p>
          </div>
        )}
      </div>
      
      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-center mb-4">
          <Zap className="w-5 h-5 text-primary-600 mr-2" />
          <h2 className="text-lg font-medium text-gray-900">AI Customs Insights</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Duty Optimization Opportunities</h3>
            <p className="text-sm text-blue-700">
              Our AI has identified potential duty savings of approximately $12,500 through proper classification and valuation adjustments.
            </p>
            <div className="mt-3 flex items-center text-xs text-blue-600">
              <Zap className="w-3 h-3 mr-1" />
              <span>Based on analysis of 25 similar shipments</span>
            </div>
          </div>
          
          <div className="bg-amber-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-amber-800 mb-2">Compliance Risk Alert</h3>
            <p className="text-sm text-amber-700">
              3 shipments from China have incomplete documentation that may lead to customs delays. Recommend immediate attention.
            </p>
            <div className="mt-3 flex items-center text-xs text-amber-600">
              <Zap className="w-3 h-3 mr-1" />
              <span>High priority based on arrival dates</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default CustomsManagement;