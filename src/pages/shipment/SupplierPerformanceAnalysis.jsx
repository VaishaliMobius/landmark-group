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
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download, 
  Filter, 
  Search, 
  RefreshCw, 
  Star, 
  Clock, 
  Package, 
  DollarSign, 
  AlertCircle, 
  CheckCircle, 
  Zap,
  Award,
  Truck,
  FileText,
  BarChart2,
  Loader2,
  ChevronDown,
  ChevronUp,
  X,
  Eye,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useShipmentStore from '../../stores/shipmentStore';

function SupplierPerformanceAnalysis() {
  const navigate = useNavigate();
  const { suppliers } = useShipmentStore();
  
  const [timeframe, setTimeframe] = useState('6months');
  const [selectedSupplier, setSelectedSupplier] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedSupplierDetail, setSelectedSupplierDetail] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [performanceFilter, setPerformanceFilter] = useState('all');
  
  // Generate mock performance data
  const [performanceData, setPerformanceData] = useState([]);
  const [supplierScorecard, setSupplierScorecard] = useState([]);
  const [riskMatrix, setRiskMatrix] = useState([]);
  const [complianceData, setComplianceData] = useState([]);
  const [trendData, setTrendData] = useState([]);
  
  // Generate mock data on component mount
  useEffect(() => {
    generateMockData();
  }, []);
  
  // Generate mock data
  const generateMockData = () => {
    // Performance data for suppliers
    const performance = suppliers.map(supplier => {
      const onTimeDelivery = supplier.performance?.onTimeDelivery || Math.floor(Math.random() * 30) + 70;
      const qualityRating = supplier.performance?.qualityRating || (Math.floor(Math.random() * 15) + 35) / 10;
      const responseTime = Math.floor(Math.random() * 48) + 12; // 12-60 hours
      const documentAccuracy = Math.floor(Math.random() * 20) + 80; // 80-100%
      const costCompetitiveness = Math.floor(Math.random() * 30) + 70; // 70-100%
      
      // Calculate overall score
      const overallScore = Math.round(
        (onTimeDelivery * 0.3) + 
        (qualityRating * 20 * 0.3) + 
        ((100 - (responseTime / 60 * 100)) * 0.15) + 
        (documentAccuracy * 0.15) + 
        (costCompetitiveness * 0.1)
      );
      
      return {
        id: supplier.id,
        name: supplier.name,
        category: supplier.category || 'Technology',
        onTimeDelivery,
        qualityRating,
        responseTime,
        documentAccuracy,
        costCompetitiveness,
        overallScore,
        shipments: supplier.totalOrders || Math.floor(Math.random() * 50) + 10,
        spend: supplier.totalSpend || Math.floor(Math.random() * 500000) + 50000,
        exceptions: Math.floor(Math.random() * 10),
        riskScore: Math.floor(Math.random() * 50) + 10,
        complianceScore: Math.floor(Math.random() * 20) + 80
      };
    });
    
    setPerformanceData(performance);
    
    // Scorecard data
    const scorecard = performance.map(supplier => ({
      name: supplier.name,
      onTimeDelivery: supplier.onTimeDelivery,
      quality: supplier.qualityRating * 20,
      responseTime: (100 - (supplier.responseTime / 60 * 100)),
      documentAccuracy: supplier.documentAccuracy,
      costCompetitiveness: supplier.costCompetitiveness
    }));
    
    setSupplierScorecard(scorecard);
    
    // Risk matrix data
    const riskData = performance.map(supplier => ({
      name: supplier.name,
      riskScore: supplier.riskScore,
      spend: supplier.spend,
      category: supplier.category
    }));
    
    setRiskMatrix(riskData);
    
    // Compliance data
    const compliance = performance.map(supplier => ({
      name: supplier.name,
      complianceScore: supplier.complianceScore,
      documentCompliance: Math.floor(Math.random() * 15) + 85,
      regulatoryCompliance: Math.floor(Math.random() * 15) + 85,
      sustainabilityScore: Math.floor(Math.random() * 30) + 70
    }));
    
    setComplianceData(compliance);
    
    // Trend data (6 months)
    const trends = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    for (let i = 0; i < months.length; i++) {
      const monthData = {
        month: months[i],
      };
      
      // Add data for each supplier
      performance.forEach(supplier => {
        // Generate slightly varying performance metrics for each month
        const variation = Math.random() * 10 - 5; // -5 to +5
        monthData[supplier.name] = Math.max(60, Math.min(100, supplier.onTimeDelivery + variation));
      });
      
      trends.push(monthData);
    }
    
    setTrendData(trends);
  };
  
  // Filter suppliers based on search and filters
  const filteredSuppliers = performanceData.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || supplier.category === categoryFilter;
    
    let matchesPerformance = true;
    if (performanceFilter === 'excellent') {
      matchesPerformance = supplier.overallScore >= 90;
    } else if (performanceFilter === 'good') {
      matchesPerformance = supplier.overallScore >= 80 && supplier.overallScore < 90;
    } else if (performanceFilter === 'average') {
      matchesPerformance = supplier.overallScore >= 70 && supplier.overallScore < 80;
    } else if (performanceFilter === 'poor') {
      matchesPerformance = supplier.overallScore < 70;
    }
    
    return matchesSearch && matchesCategory && matchesPerformance;
  });
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      generateMockData();
      setIsRefreshing(false);
    }, 1500);
  };
  
  // View supplier details
  const viewSupplierDetails = (supplier) => {
    setSelectedSupplierDetail(supplier);
    setShowDetailModal(true);
  };
  
  // Get performance color
  const getPerformanceColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  // Get performance badge color
  const getPerformanceBadgeColor = (score) => {
    if (score >= 90) return 'bg-green-100 text-green-800';
    if (score >= 80) return 'bg-blue-100 text-blue-800';
    if (score >= 70) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };
  
  // Get unique categories
  const categories = [...new Set(performanceData.map(supplier => supplier.category))];
  
  // Colors for charts
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#6366F1'];
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Supplier Performance Analysis</h1>
          <p className="mt-2 text-gray-600">Comprehensive analytics and insights on supplier performance</p>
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
            className="btn-primary"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Report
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
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="input"
            >
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="12months">Last 12 Months</option>
            </select>
            
            <select
              value={selectedSupplier}
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="input"
            >
              <option value="all">All Suppliers</option>
              {performanceData.map(supplier => (
                <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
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
                  Category
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Performance Level
                </label>
                <select
                  value={performanceFilter}
                  onChange={(e) => setPerformanceFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Performance Levels</option>
                  <option value="excellent">Excellent (90%+)</option>
                  <option value="good">Good (80-89%)</option>
                  <option value="average">Average (70-79%)</option>
                  <option value="poor">Poor (Below 70%)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Minimum Shipments
                </label>
                <input
                  type="number"
                  min="0"
                  className="input"
                  placeholder="Enter minimum shipments"
                />
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('all');
                  setPerformanceFilter('all');
                  setSelectedSupplier('all');
                }}
                className="btn-secondary"
              >
                Reset All Filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Performance Metrics</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={filteredSuppliers}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  tick={{ fontSize: 12 }}
                  width={100}
                />
                <Tooltip formatter={(value) => [`${value}%`, '']} />
                <Legend />
                <Bar dataKey="onTimeDelivery" name="On-Time Delivery" fill="#3B82F6" />
                <Bar dataKey="documentAccuracy" name="Document Accuracy" fill="#10B981" />
                <Bar dataKey="costCompetitiveness" name="Cost Competitiveness" fill="#F59E0B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* Overall Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Overall Performance</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={filteredSuppliers}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, '']} />
                <Bar 
                  dataKey="overallScore" 
                  name="Overall Score" 
                  fill="#3B82F6"
                  label={{ position: 'top', formatter: (value) => `${value}%` }}
                >
                  {filteredSuppliers.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={
                        entry.overallScore >= 90 ? '#10B981' :
                        entry.overallScore >= 80 ? '#3B82F6' :
                        entry.overallScore >= 70 ? '#F59E0B' :
                        '#EF4444'
                      } 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Supplier Scorecard and Risk Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Supplier Scorecard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Supplier Scorecard</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius={90} data={selectedSupplier === 'all' ? supplierScorecard : supplierScorecard.filter(s => s.name === performanceData.find(p => p.id === selectedSupplier)?.name)}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                {selectedSupplier === 'all' ? (
                  supplierScorecard.map((supplier, index) => (
                    <Radar
                      key={supplier.name}
                      name={supplier.name}
                      dataKey="onTimeDelivery"
                      stroke={COLORS[index % COLORS.length]}
                      fill={COLORS[index % COLORS.length]}
                      fillOpacity={0.6}
                    />
                  ))
                ) : (
                  <Radar
                    name={performanceData.find(p => p.id === selectedSupplier)?.name || 'Selected Supplier'}
                    dataKey="onTimeDelivery"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.6}
                  />
                )}
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* Risk Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Supplier Risk Matrix</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid />
                <XAxis 
                  type="number" 
                  dataKey="riskScore" 
                  name="Risk Score" 
                  domain={[0, 100]}
                  label={{ value: 'Risk Score', position: 'bottom', offset: 0 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="spend" 
                  name="Annual Spend" 
                  label={{ value: 'Annual Spend ($)', angle: -90, position: 'left' }}
                />
                <ZAxis 
                  type="number" 
                  range={[100, 500]} 
                  dataKey="complianceScore"
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  formatter={(value, name, props) => {
                    if (name === 'Risk Score') return [`${value}`, name];
                    if (name === 'Annual Spend') return [`$${value.toLocaleString()}`, name];
                    return [value, name];
                  }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border border-gray-200 rounded-md shadow-md">
                          <p className="font-medium text-gray-900">{payload[0].payload.name}</p>
                          <p className="text-sm text-gray-600">Risk Score: {payload[0].value}</p>
                          <p className="text-sm text-gray-600">Annual Spend: ${payload[1].value.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Category: {payload[0].payload.category}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter 
                  name="Suppliers" 
                  data={selectedSupplier === 'all' ? riskMatrix : riskMatrix.filter(s => s.name === performanceData.find(p => p.id === selectedSupplier)?.name)} 
                  fill="#3B82F6"
                >
                  {riskMatrix.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={
                        entry.riskScore < 30 ? '#10B981' :
                        entry.riskScore < 60 ? '#F59E0B' :
                        '#EF4444'
                      } 
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Performance Trends and Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Performance Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Performance Trends</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={trendData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[60, 100]} />
                <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, '']} />
                <Legend />
                {selectedSupplier === 'all' ? (
                  performanceData.slice(0, 5).map((supplier, index) => (
                    <Line
                      key={supplier.id}
                      type="monotone"
                      dataKey={supplier.name}
                      stroke={COLORS[index % COLORS.length]}
                      activeDot={{ r: 8 }}
                      name={supplier.name}
                    />
                  ))
                ) : (
                  <Line
                    type="monotone"
                    dataKey={performanceData.find(p => p.id === selectedSupplier)?.name}
                    stroke="#3B82F6"
                    activeDot={{ r: 8 }}
                    name={performanceData.find(p => p.id === selectedSupplier)?.name}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* Compliance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-medium text-gray-900 mb-6">Compliance Metrics</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={selectedSupplier === 'all' ? complianceData : complianceData.filter(s => s.name === performanceData.find(p => p.id === selectedSupplier)?.name)}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, '']} />
                <Legend />
                <Bar dataKey="documentCompliance" name="Document Compliance" fill="#3B82F6" />
                <Bar dataKey="regulatoryCompliance" name="Regulatory Compliance" fill="#10B981" />
                <Bar dataKey="sustainabilityScore" name="Sustainability Score" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Supplier Performance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-gray-900">Supplier Performance Summary</h2>
          <button
            type="button"
            className="btn-secondary text-sm"
          >
            <Download className="w-4 h-4 mr-1" />
            Export
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Supplier
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  On-Time Delivery
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quality Rating
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Response Time
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Overall Score
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSuppliers.map((supplier) => (
                <tr key={supplier.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <Users className="h-5 w-5 text-gray-500" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{supplier.name}</div>
                        <div className="text-sm text-gray-500">{supplier.shipments} shipments</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{supplier.category}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">{supplier.onTimeDelivery}%</div>
                      <div className={`ml-2 flex-shrink-0 ${
                        supplier.onTimeDelivery >= 90 ? 'text-green-600' :
                        supplier.onTimeDelivery >= 80 ? 'text-blue-600' :
                        supplier.onTimeDelivery >= 70 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {supplier.onTimeDelivery >= 90 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : supplier.onTimeDelivery >= 70 ? (
                          <TrendingDown className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">{supplier.qualityRating.toFixed(1)}/5</div>
                      <div className="ml-2 flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${
                              i < Math.floor(supplier.qualityRating) ? 'text-yellow-400 fill-current' : 
                              i < supplier.qualityRating ? 'text-yellow-400 fill-current opacity-50' : 
                              'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{supplier.responseTime} hours</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPerformanceBadgeColor(supplier.overallScore)}`}>
                      {supplier.overallScore}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      supplier.riskScore < 30 ? 'bg-green-100 text-green-800' :
                      supplier.riskScore < 60 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {supplier.riskScore < 30 ? 'Low' :
                       supplier.riskScore < 60 ? 'Medium' :
                       'High'} Risk
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      type="button"
                      onClick={() => viewSupplierDetails(supplier)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredSuppliers.length === 0 && (
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No suppliers found</h3>
            <p className="text-gray-500">
              No suppliers match your current filters. Try adjusting your search criteria.
            </p>
          </div>
        )}
      </motion.div>
      
      {/* Supplier Detail Modal */}
      {showDetailModal && selectedSupplierDetail && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <Users className="h-6 w-6 text-gray-500" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-xl font-semibold text-gray-900">{selectedSupplierDetail.name}</h2>
                    <p className="text-gray-600">{selectedSupplierDetail.category}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {/* Performance Summary */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className="relative w-20 h-20">
                      <svg viewBox="0 0 36 36" className="w-full h-full">
                        <path
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="3"
                          strokeDasharray="100, 100"
                        />
                        <path
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke={
                            selectedSupplierDetail.overallScore >= 90 ? '#10B981' :
                            selectedSupplierDetail.overallScore >= 80 ? '#3B82F6' :
                            selectedSupplierDetail.overallScore >= 70 ? '#F59E0B' :
                            '#EF4444'
                          }
                          strokeWidth="3"
                          strokeDasharray={`${selectedSupplierDetail.overallScore}, 100`}
                        />
                        <text x="18" y="20.5" className={`text-3xl font-bold ${getPerformanceColor(selectedSupplierDetail.overallScore)}`} textAnchor="middle">
                          {selectedSupplierDetail.overallScore}
                        </text>
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">Overall Performance Score</h3>
                      <p className="text-sm text-gray-600">Based on delivery, quality, response time, and compliance</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Annual Spend</p>
                      <p className="text-xl font-bold text-gray-900">${selectedSupplierDetail.spend.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Shipments</p>
                      <p className="text-xl font-bold text-gray-900">{selectedSupplierDetail.shipments}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Performance Metrics</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">On-Time Delivery</span>
                        <span className="text-sm font-medium text-gray-900">{selectedSupplierDetail.onTimeDelivery}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.onTimeDelivery >= 90 ? 'bg-green-500' :
                            selectedSupplierDetail.onTimeDelivery >= 80 ? 'bg-blue-500' :
                            selectedSupplierDetail.onTimeDelivery >= 70 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${selectedSupplierDetail.onTimeDelivery}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Quality Rating</span>
                        <span className="text-sm font-medium text-gray-900">{selectedSupplierDetail.qualityRating.toFixed(1)}/5</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.qualityRating >= 4.5 ? 'bg-green-500' :
                            selectedSupplierDetail.qualityRating >= 4.0 ? 'bg-blue-500' :
                            selectedSupplierDetail.qualityRating >= 3.5 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${(selectedSupplierDetail.qualityRating / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Document Accuracy</span>
                        <span className="text-sm font-medium text-gray-900">{selectedSupplierDetail.documentAccuracy}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.documentAccuracy >= 90 ? 'bg-green-500' :
                            selectedSupplierDetail.documentAccuracy >= 80 ? 'bg-blue-500' :
                            selectedSupplierDetail.documentAccuracy >= 70 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${selectedSupplierDetail.documentAccuracy}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Cost Competitiveness</span>
                        <span className="text-sm font-medium text-gray-900">{selectedSupplierDetail.costCompetitiveness}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.costCompetitiveness >= 90 ? 'bg-green-500' :
                            selectedSupplierDetail.costCompetitiveness >= 80 ? 'bg-blue-500' :
                            selectedSupplierDetail.costCompetitiveness >= 70 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${selectedSupplierDetail.costCompetitiveness}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Risk & Compliance</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Risk Score</span>
                        <span className={`text-sm font-medium ${
                          selectedSupplierDetail.riskScore < 30 ? 'text-green-600' :
                          selectedSupplierDetail.riskScore < 60 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {selectedSupplierDetail.riskScore}/100
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.riskScore < 30 ? 'bg-green-500' :
                            selectedSupplierDetail.riskScore < 60 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${selectedSupplierDetail.riskScore}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Compliance Score</span>
                        <span className="text-sm font-medium text-gray-900">{selectedSupplierDetail.complianceScore}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.complianceScore >= 90 ? 'bg-green-500' :
                            selectedSupplierDetail.complianceScore >= 80 ? 'bg-blue-500' :
                            selectedSupplierDetail.complianceScore >= 70 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${selectedSupplierDetail.complianceScore}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Exceptions</span>
                        <span className="text-sm font-medium text-gray-900">{selectedSupplierDetail.exceptions}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            selectedSupplierDetail.exceptions <= 2 ? 'bg-green-500' :
                            selectedSupplierDetail.exceptions <= 5 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(100, selectedSupplierDetail.exceptions * 10)}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Risk Factors</h4>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Financial</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              selectedSupplierDetail.riskScore < 30 ? 'bg-green-100 text-green-800' :
                              selectedSupplierDetail.riskScore < 60 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {selectedSupplierDetail.riskScore < 30 ? 'Low' :
                               selectedSupplierDetail.riskScore < 60 ? 'Medium' :
                               'High'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Operational</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Low</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Compliance</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800">Medium</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Geopolitical</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Low</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recommendations */}
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Zap className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">AI-Generated Recommendations</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <ul className="space-y-1 list-disc list-inside">
                        {selectedSupplierDetail.onTimeDelivery < 90 && (
                          <li>Work with supplier to improve on-time delivery performance through better forecasting and planning</li>
                        )}
                        {selectedSupplierDetail.qualityRating < 4.5 && (
                          <li>Implement joint quality improvement program to address recurring quality issues</li>
                        )}
                        {selectedSupplierDetail.responseTime > 24 && (
                          <li>Establish clearer communication protocols to improve response time</li>
                        )}
                        {selectedSupplierDetail.documentAccuracy < 95 && (
                          <li>Provide document templates and training to improve documentation accuracy</li>
                        )}
                        {selectedSupplierDetail.riskScore > 50 && (
                          <li>Develop risk mitigation plan to address high-risk areas</li>
                        )}
                        {selectedSupplierDetail.overallScore >= 90 && (
                          <li>Consider for preferred supplier status based on excellent performance</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  className="btn-secondary"
                >
                  <BarChart2 className="w-4 h-4 mr-2" />
                  View Full Report
                </button>
                <button
                  type="button"
                  onClick={() => setShowDetailModal(false)}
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

export default SupplierPerformanceAnalysis;