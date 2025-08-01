import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { 
  Package, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Calendar, 
  Filter, 
  Download, 
  RefreshCw,
  Truck,
  Ship,
  Plane,
  Globe,
  FileText,
  DollarSign,
  Zap,
  Search,
  Plus,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useShipmentStore from '../../stores/shipmentStore';

function ShipmentDashboard() {
  const navigate = useNavigate();
  const { 
    shipments, 
    getShipmentAnalytics, 
    getShipmentPerformanceData,
    getExceptionHeatmapData,
    getPredictiveAnalyticsData
  } = useShipmentStore();
  
  const [timeframe, setTimeframe] = useState('6months');
  const [analytics, setAnalytics] = useState(null);
  const [performanceData, setPerformanceData] = useState([]);
  const [exceptionData, setExceptionData] = useState([]);
  const [predictiveData, setPredictiveData] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredShipments, setFilteredShipments] = useState([]);
  
  // Load analytics data
  useEffect(() => {
    const analyticsData = getShipmentAnalytics();
    setAnalytics(analyticsData);
    
    const performance = getShipmentPerformanceData();
    setPerformanceData(performance);
    
    const exceptions = getExceptionHeatmapData();
    setExceptionData(exceptions);
    
    const predictive = getPredictiveAnalyticsData();
    setPredictiveData(predictive);
    
    setFilteredShipments(shipments);
  }, [getShipmentAnalytics, getShipmentPerformanceData, getExceptionHeatmapData, getPredictiveAnalyticsData, shipments]);
  
  // Filter shipments when search term changes
  useEffect(() => {
    if (searchTerm) {
      const filtered = shipments.filter(shipment => 
        shipment.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.shipmentDetails.status.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredShipments(filtered);
    } else {
      setFilteredShipments(shipments);
    }
  }, [searchTerm, shipments]);
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      const analyticsData = getShipmentAnalytics();
      setAnalytics(analyticsData);
      
      const performance = getShipmentPerformanceData();
      setPerformanceData(performance);
      
      const exceptions = getExceptionHeatmapData();
      setExceptionData(exceptions);
      
      const predictive = getPredictiveAnalyticsData();
      setPredictiveData(predictive);
      
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Get status badge color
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
  
  // Get status icon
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
        return <Ship className="w-4 h-4 text-blue-500" />;
      case 'Air':
        return <Plane className="w-4 h-4 text-blue-500" />;
      case 'Ground':
        return <Truck className="w-4 h-4 text-blue-500" />;
      default:
        return <Truck className="w-4 h-4 text-blue-500" />;
    }
  };
  
  // Colors for charts
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shipment Dashboard</h1>
          <p className="mt-2 text-gray-600">Monitor shipment performance and analytics</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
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
            onClick={() => navigate('/shipment/dashboard/create')}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Shipment
          </button>
        </div>
      </div>
      
      {/* KPI Cards */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Shipments</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalShipments}</p>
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
              <div className="p-3 rounded-lg bg-green-100">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">${analytics.totalValue.toLocaleString()}</p>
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
              <div className="p-3 rounded-lg bg-yellow-100">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Open Exceptions</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.openExceptions}</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-100">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Compliance Rate</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.complianceRate.toFixed(1)}%</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Shipment Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-gray-900">Shipment Performance</h2>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="input py-1 text-sm"
            >
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="12months">Last 12 Months</option>
            </select>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="onTimePercentage" 
                  name="On-Time %" 
                  stroke="#3B82F6" 
                  activeDot={{ r: 8 }}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="documentIssues" 
                  name="Document Issues" 
                  stroke="#F59E0B" 
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="customsHolds" 
                  name="Customs Holds" 
                  stroke="#EF4444" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* Shipment by Status and Mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Shipments by Status & Mode</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Chart */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3 text-center">By Status</h3>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={Object.entries(analytics?.shipmentsByStatus || {}).map(([key, value]) => ({
                        name: key,
                        value
                      }))}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {Object.entries(analytics?.shipmentsByStatus || {}).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Mode Chart */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3 text-center">By Mode</h3>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={Object.entries(analytics?.shipmentsByMode || {}).map(([key, value]) => ({
                        name: key,
                        value
                      }))}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {Object.entries(analytics?.shipmentsByMode || {}).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Exception Heatmap and Predictive Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Exception Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Exception Heatmap</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={exceptionData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis 
                  dataKey="supplier" 
                  type="category" 
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#3B82F6" name="Exception Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* Predictive Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center mb-6">
            <h2 className="text-lg font-medium text-gray-900 flex-1">Predictive Analytics</h2>
            <div className="flex items-center">
              <Zap className="w-4 h-4 text-primary-600 mr-1" />
              <span className="text-xs text-primary-600 font-medium">AI Powered</span>
            </div>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={predictiveData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="predictedShipments" name="Predicted Shipments" fill="#3B82F6" />
                <Bar yAxisId="left" dataKey="predictedDelays" name="Predicted Delays" fill="#EF4444" />
                <Line yAxisId="right" type="monotone" dataKey="confidenceScore" name="Confidence %" stroke="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Recent Shipments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2 className="text-lg font-medium text-gray-900">Recent Shipments</h2>
          
          <div className="mt-3 sm:mt-0 flex items-center">
            <div className="relative mr-3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search shipments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-9 py-1 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => navigate('/shipment/create')}
              className="btn-primary text-sm"
            >
              <Plus className="w-4 h-4 mr-1" />
              New
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reference
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Supplier
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Origin
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Destination
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mode
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ETA
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredShipments.map((shipment) => (
                <tr 
                  key={shipment.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/shipment/details/${shipment.id}`)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600">
                    {shipment.referenceNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {shipment.supplier.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {shipment.origin.city}, {shipment.origin.country}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {shipment.destination.city}, {shipment.destination.country}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      {getModeIcon(shipment.shipmentDetails.mode)}
                      <span className="ml-1">{shipment.shipmentDetails.mode}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(shipment.shipmentDetails.status)}`}>
                      {getStatusIcon(shipment.shipmentDetails.status)}
                      <span className="ml-1">{shipment.shipmentDetails.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(shipment.shipmentDetails.estimatedArrival).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredShipments.length === 0 && (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No shipments found</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm ? 
                'No shipments match your search criteria.' : 
                'There are no shipments in the system yet.'}
            </p>
            {!searchTerm && (
              <button
                type="button"
                onClick={() => navigate('/shipment/create')}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Shipment
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default ShipmentDashboard;