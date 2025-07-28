import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  FileText, 
  Shield, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Search,
  Filter,
  Plus,
  Eye,
  Download,
  BarChart3,
  Calendar,
  DollarSign,
  Award,
  Zap,
  Target,
  Activity,
  Building2,
  Globe,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  AlertCircle,
  TrendingDown,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Database,
  FileX,
  UserCheck,
  ClipboardCheck,
  Gauge,
  Network,
  Timer,
  BadgeCheck
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  ComposedChart,
  Scatter,
  ScatterChart,
  ZAxis,
  RadialBarChart,
  RadialBar,
  Legend
} from 'recharts';
import { useVendorOnboardingStore } from '../../stores/vendorOnboardingStore';
import {mockData} from '../../data/mockData';

function VendorOnboardingDashboard() {
  const {
    onboardingRequests,
    documentProcessing,
    complianceQuestionnaires,
    riskScoring,
    approvalWorkflows,
    monitoringAlerts,
    analytics,
    createBuyerInitiatedRequest,
    updateAnalytics
  } = useVendorOnboardingStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [timeframe, setTimeframe] = useState('current_year');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Enhanced vendor data from mockData
  const vendorData = mockData.vendors || [];
  
  // Enhanced analytics calculations
  const currentYear = new Date().getFullYear();
  const lastYear = currentYear - 1;
  
  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      updateAnalytics();
    }, 30000); // Update every 30 seconds
    
    return () => clearInterval(interval);
  }, [updateAnalytics]);

  // Enhanced filtering logic
  const filteredRequests = onboardingRequests.filter(request => {
    const matchesSearch = request.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || request.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Enhanced metrics calculations
  const totalRequests = onboardingRequests.length;
  const pendingRequests = onboardingRequests.filter(req => req.status.includes('pending')).length;
  const completedRequests = onboardingRequests.filter(req => req.status === 'completed').length;
  const inReviewRequests = onboardingRequests.filter(req => req.status.includes('review')).length;
  const rejectedRequests = onboardingRequests.filter(req => req.status === 'rejected').length;
  
  // Calculate completion rate
  const completionRate = totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0;
  
  // Calculate average processing time
  const completedRequestsWithTime = onboardingRequests.filter(req => 
    req.status === 'completed' && req.completedAt
  );
  
  const avgProcessingTime = completedRequestsWithTime.length > 0 ? 
    Math.round(completedRequestsWithTime.reduce((sum, req) => {
      const created = new Date(req.createdAt);
      const completed = new Date(req.completedAt);
      return sum + (completed - created) / (1000 * 60 * 60 * 24);
    }, 0) / completedRequestsWithTime.length) : 0;

  // Risk scoring calculations
  const averageRiskScore = riskScoring.length > 0 ? 
    Math.round(riskScoring.reduce((sum, rs) => sum + rs.overallScore, 0) / riskScoring.length) : 0;

  // Vendor performance metrics from mockData
  const vendorPerformanceMetrics = vendorData.reduce((acc, vendor) => {
    if (vendor.yearlyData && vendor.yearlyData[currentYear]) {
      acc.totalSpend += vendor.yearlyData[currentYear].spend || 0;
      acc.totalOrders += vendor.yearlyData[currentYear].orders || 0;
      acc.avgOnTimeDelivery += vendor.performance?.onTimeDelivery || 0;
      acc.avgQualityRating += vendor.performance?.qualityRating || 0;
      acc.activeVendors += vendor.status === 'active' ? 1 : 0;
    }
    return acc;
  }, {
    totalSpend: 0,
    totalOrders: 0,
    avgOnTimeDelivery: 0,
    avgQualityRating: 0,
    activeVendors: 0
  });

  vendorPerformanceMetrics.avgOnTimeDelivery = vendorData.length > 0 ? 
    Math.round(vendorPerformanceMetrics.avgOnTimeDelivery / vendorData.length) : 0;
  vendorPerformanceMetrics.avgQualityRating = vendorData.length > 0 ? 
    (vendorPerformanceMetrics.avgQualityRating / vendorData.length).toFixed(1) : 0;

  // Enhanced status distribution
  const statusDistribution = [
    { 
      name: 'Pending', 
      value: pendingRequests, 
      color: '#F59E0B',
      percentage: totalRequests > 0 ? Math.round((pendingRequests / totalRequests) * 100) : 0
    },
    { 
      name: 'In Review', 
      value: inReviewRequests, 
      color: '#3B82F6',
      percentage: totalRequests > 0 ? Math.round((inReviewRequests / totalRequests) * 100) : 0
    },
    { 
      name: 'Completed', 
      value: completedRequests, 
      color: '#10B981',
      percentage: totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0
    },
    { 
      name: 'Rejected', 
      value: rejectedRequests, 
      color: '#EF4444',
      percentage: totalRequests > 0 ? Math.round((rejectedRequests / totalRequests) * 100) : 0
    }
  ];

  // Risk distribution with enhanced data
  const riskDistribution = [
    { 
      name: 'Low Risk', 
      value: riskScoring.filter(rs => rs.overallScore >= 80).length, 
      color: '#10B981',
      range: '80-100'
    },
    { 
      name: 'Medium Risk', 
      value: riskScoring.filter(rs => rs.overallScore >= 60 && rs.overallScore < 80).length, 
      color: '#F59E0B',
      range: '60-79'
    },
    { 
      name: 'High Risk', 
      value: riskScoring.filter(rs => rs.overallScore < 60).length, 
      color: '#EF4444',
      range: '0-59'
    }
  ];

  // Monthly trend data for enhanced analytics
  const monthlyTrendData = [
    { month: 'Jan', applications: 12, completed: 10, avgTime: 14, successRate: 83 },
    { month: 'Feb', applications: 15, completed: 13, avgTime: 12, successRate: 87 },
    { month: 'Mar', applications: 18, completed: 16, avgTime: 11, successRate: 89 },
    { month: 'Apr', applications: 22, completed: 19, avgTime: 13, successRate: 86 },
    { month: 'May', applications: 20, completed: 18, avgTime: 10, successRate: 90 },
    { month: 'Jun', applications: 25, completed: 23, avgTime: 9, successRate: 92 },
    { month: 'Jul', applications: 28, completed: 26, avgTime: 8, successRate: 93 }
  ];

  // Category distribution
  const categoryDistribution = onboardingRequests.reduce((acc, req) => {
    acc[req.category] = (acc[req.category] || 0) + 1;
    return acc;
  }, {});

  const categoryData = Object.entries(categoryDistribution).map(([category, count]) => ({
    category,
    count,
    percentage: Math.round((count / totalRequests) * 100)
  }));

  // Helper functions
  const getStatusColor = (status) => {
    const statusColors = {
      'pending_vendor_response': 'bg-amber-100 text-amber-800 border-amber-200',
      'document_review': 'bg-blue-100 text-blue-800 border-blue-200',
      'compliance_review': 'bg-purple-100 text-purple-800 border-purple-200',
      'completed': 'bg-green-100 text-green-800 border-green-200',
      'rejected': 'bg-red-100 text-red-800 border-red-200',
      'active': 'bg-green-100 text-green-800 border-green-200',
      'inactive': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getPriorityColor = (priority) => {
    const priorityColors = {
      'high': 'bg-red-100 text-red-800 border-red-200',
      'medium': 'bg-amber-100 text-amber-800 border-amber-200',
      'low': 'bg-green-100 text-green-800 border-green-200'
    };
    return priorityColors[priority] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 60) return { level: 'Medium', color: 'text-amber-600', bg: 'bg-amber-100' };
    return { level: 'High', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    updateAnalytics();
    setRefreshing(false);
  };

  const handleCreateRequest = (requestData) => {
    createBuyerInitiatedRequest(requestData);
    setShowCreateModal(false);
    updateAnalytics();
  };

  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Executive Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="group relative overflow-hidden"
        >
          <div className="card border-l-4 border-l-blue-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Onboarding</p>
                  <p className="text-3xl font-bold text-gray-900">{totalRequests}</p>
                  <p className="text-xs text-blue-600 font-medium">+12% from last month</p>
                </div>
              </div>
              <div className="text-right">
                <ArrowUpRight className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="group relative overflow-hidden"
        >
          <div className="card border-l-4 border-l-amber-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-lg">
                  <Timer className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Processing Time</p>
                  <p className="text-3xl font-bold text-gray-900">{avgProcessingTime}d</p>
                  <p className="text-xs text-green-600 font-medium">-15% improvement</p>
                </div>
              </div>
              <div className="text-right">
                <TrendingDown className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="group relative overflow-hidden"
        >
          <div className="card border-l-4 border-l-green-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-3xl font-bold text-gray-900">{completionRate}%</p>
                  <p className="text-xs text-green-600 font-medium">Target: 90%</p>
                </div>
              </div>
              <div className="text-right">
                <Target className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="group relative overflow-hidden"
        >
          <div className="card border-l-4 border-l-purple-500 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg">
                  <Gauge className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Risk Score</p>
                  <p className="text-3xl font-bold text-gray-900">{averageRiskScore}</p>
                  <p className="text-xs text-gray-600">Industry Avg: 72</p>
                </div>
              </div>
              <div className="text-right">
                {averageRiskScore >= 80 ? (
                  <Shield className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Onboarding Performance Trends</h3>
                <p className="text-sm text-gray-600 mt-1">Monthly application and completion rates</p>
              </div>
              <div className="flex items-center space-x-2">
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="current_year">Current Year</option>
                  <option value="last_year">Last Year</option>
                  <option value="all_time">All Time</option>
                </select>
                <button
                  onClick={handleRefresh}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                  />
                  <YAxis 
                    yAxisId="left"
                    tick={{ fontSize: 12 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right"
                    tick={{ fontSize: 12 }}
                    axisLine={{ stroke: '#e5e7eb' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar 
                    yAxisId="left"
                    dataKey="applications" 
                    fill="#3B82F6" 
                    radius={[4, 4, 0, 0]}
                    name="Applications"
                  />
                  <Bar 
                    yAxisId="left"
                    dataKey="completed" 
                    fill="#10B981" 
                    radius={[4, 4, 0, 0]}
                    name="Completed"
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="successRate" 
                    stroke="#8B5CF6" 
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                    name="Success Rate (%)"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          {/* Status Distribution */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h3>
            <div className="space-y-4">
              {statusDistribution.map((status, index) => (
                <div key={status.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: status.color }}
                    ></div>
                    <span className="text-sm font-medium text-gray-700">{status.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">{status.value}</span>
                    <span className="text-xs text-gray-500 ml-1">({status.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Requests</span>
                <span className="font-semibold text-gray-900">{totalRequests}</span>
              </div>
            </div>
          </div>

          {/* Critical Alerts */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Critical Alerts</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {monitoringAlerts.filter(alert => alert.severity === 'high' && alert.status === 'active').length} Active
              </span>
            </div>
            <div className="space-y-3">
              {monitoringAlerts
                .filter(alert => alert.severity === 'high' && alert.status === 'active')
                .slice(0, 3)
                .map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-100">
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-red-900">{alert.type.replace(/_/g, ' ')}</p>
                    <p className="text-xs text-red-700 mt-1 truncate">{alert.message}</p>
                  </div>
                </div>
              ))}
              
              {monitoringAlerts.filter(alert => alert.severity === 'high' && alert.status === 'active').length === 0 && (
                <div className="text-center py-4">
                  <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">No critical alerts</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Vendor Portfolio Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Vendor Portfolio Health</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{vendorPerformanceMetrics.activeVendors}</div>
              <div className="text-sm text-gray-600">Active Vendors</div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-3">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                ${(vendorPerformanceMetrics.totalSpend / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Total Spend YTD</div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-3">
                <Star className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {vendorPerformanceMetrics.avgQualityRating}
              </div>
              <div className="text-sm text-gray-600">Avg Quality Rating</div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-3">
                <Target className="w-8 h-8 text-amber-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {vendorPerformanceMetrics.avgOnTimeDelivery}%
              </div>
              <div className="text-sm text-gray-600">On-Time Delivery</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Risk Assessment Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="20%" 
                outerRadius="90%" 
                data={riskDistribution}
              >
                <RadialBar 
                  dataKey="value" 
                  cornerRadius={4}
                  fill={(entry) => entry.color}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* SLA Performance Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Service Level Agreement Performance</h3>
            <p className="text-sm text-gray-600 mt-1">Key performance indicators against established SLA targets</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              SLA Compliant
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="relative">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{analytics.slaMetrics.averageOnboardingTime}d</div>
              <div className="text-sm font-medium text-gray-900 mb-1">Avg Onboarding Time</div>
              <div className="text-xs text-gray-600">Target: ≤15 days</div>
              <div className="mt-3 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((15 / analytics.slaMetrics.averageOnboardingTime) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">{analytics.slaMetrics.onboardingSuccessRate}%</div>
              <div className="text-sm font-medium text-gray-900 mb-1">Success Rate</div>
              <div className="text-xs text-gray-600">Target: ≥90%</div>
              <div className="mt-3 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${analytics.slaMetrics.onboardingSuccessRate}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{analytics.slaMetrics.overallSatisfactionScore}</div>
              <div className="text-sm font-medium text-gray-900 mb-1">Satisfaction Score</div>
              <div className="text-xs text-gray-600">Target: ≥4.0</div>
              <div className="mt-3 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(analytics.slaMetrics.overallSatisfactionScore / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">{analytics.slaMetrics.documentProcessingTime || 3}d</div>
              <div className="text-sm font-medium text-gray-900 mb-1">Doc Processing</div>
              <div className="text-xs text-gray-600">Target: ≤3 days</div>
              <div className="mt-3 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((3 / (analytics.slaMetrics.documentProcessingTime || 3)) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const renderRequestsTab = () => (
    <div className="space-y-6">
      {/* Enhanced Filters and Actions */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by vendor name or request ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10 w-full"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input min-w-[150px]"
              >
                <option value="all">All Status</option>
                <option value="pending_vendor_response">Pending Response</option>
                <option value="document_review">Document Review</option>
                <option value="compliance_review">Compliance Review</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
              
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="input min-w-[140px]"
              >
                <option value="all">All Categories</option>
                <option value="Technology">Technology</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Office Supplies">Office Supplies</option>
                <option value="Environmental Services">Environmental</option>
              </select>
              
              <button className="btn-secondary whitespace-nowrap">
                <Filter className="w-4 h-4 mr-2" />
                Advanced
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="text-sm text-gray-600">
              Showing {filteredRequests.length} of {totalRequests} requests
            </div>
            <button 
              onClick={handleRefresh}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">In Progress</p>
              <p className="text-2xl font-bold text-blue-700">{pendingRequests + inReviewRequests}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Completed</p>
              <p className="text-2xl font-bold text-green-700">{completedRequests}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-amber-900">Avg Time</p>
              <p className="text-2xl font-bold text-amber-700">{avgProcessingTime}d</p>
            </div>
            <Timer className="w-8 h-8 text-amber-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Success Rate</p>
              <p className="text-2xl font-bold text-purple-700">{completionRate}%</p>
            </div>
            <Target className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Enhanced Requests List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredRequests.map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              className="card hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary-500 group cursor-pointer"
              onClick={() => {
                setSelectedRequest(request);
                setShowDetailModal(true);
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                          {request.vendorName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {request.vendorName}
                          </h3>
                          <p className="text-sm text-gray-600">{request.id}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(request.status)}`}>
                          {request.status.replace(/_/g, ' ')}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(request.priority)}`}>
                          {request.priority} priority
                        </span>
                        {request.type === 'buyer_initiated' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                            <Building2 className="w-3 h-3 mr-1" />
                            Internal
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button 
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle view action
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle download action
                        }}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                    </div>
                  </div>
                  
                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <Users className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Requested by:</span>
                        <p className="font-medium text-gray-900">
                          {request.type === 'buyer_initiated' ? request.requestedBy : 'Self-Service'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Category:</span>
                        <p className="font-medium text-gray-900">{request.category}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Est. Value:</span>
                        <p className="font-medium text-gray-900">
                          ${request.estimatedValue?.toLocaleString() || 'N/A'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Created:</span>
                        <p className="font-medium text-gray-900">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  {request.contactInfo && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">
                            {request.contactInfo.email || request.email}
                          </span>
                        </div>
                        {request.contactInfo.phone && (
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">{request.contactInfo.phone}</span>
                          </div>
                        )}
                        {request.contactInfo.website && (
                          <div className="flex items-center space-x-2">
                            <Globe className="w-4 h-4 text-gray-400" />
                            <a 
                              href={request.contactInfo.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-primary-600 hover:text-primary-700 transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Visit Website
                              <ExternalLink className="w-3 h-3 ml-1 inline" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Progress Bar */}
                  {request.submissionProgress !== undefined && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Completion Progress</span>
                        <span className="text-sm font-semibold text-gray-900">{request.submissionProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className="bg-gradient-to-r from-primary-500 to-primary-600 h-2.5 rounded-full transition-all duration-500 relative overflow-hidden" 
                          style={{ width: `${request.submissionProgress}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 -skew-x-12 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Business Justification */}
                  {request.businessJustification && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r-lg">
                      <div className="flex items-start">
                        <FileText className="w-4 h-4 text-blue-400 mt-0.5 mr-2 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-blue-900 mb-1">Business Justification</p>
                          <p className="text-sm text-blue-800">{request.businessJustification}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredRequests.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Database className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all' 
                ? 'Try adjusting your filters to see more results.'
                : 'Get started by creating a new vendor onboarding request.'
              }
            </p>
            {(searchTerm || statusFilter !== 'all' || categoryFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setCategoryFilter('all');
                }}
                className="btn-secondary"
              >
                Clear Filters
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );

  const renderComplianceTab = () => (
    <div className="space-y-8">
      {/* Compliance Dashboard Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Compliance & Risk Management</h2>
          <p className="text-gray-600 mt-1">Comprehensive vendor risk assessment and regulatory compliance monitoring</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
          <button className="btn-primary">
            <Shield className="w-4 h-4 mr-2" />
            Run Assessment
          </button>
        </div>
      </div>

      {/* Compliance Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border-l-4 border-l-green-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">ESG Compliance</p>
              <p className="text-3xl font-bold text-gray-900">
                {complianceQuestionnaires.filter(q => q.type === 'esg').length}
              </p>
              <p className="text-xs text-green-600 font-medium">98% compliant</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white">
              <Shield className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card border-l-4 border-l-blue-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">AML/KYC Checks</p>
              <p className="text-3xl font-bold text-gray-900">
                {complianceQuestionnaires.filter(q => q.type === 'aml').length}
              </p>
              <p className="text-xs text-blue-600 font-medium">All verified</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <UserCheck className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card border-l-4 border-l-purple-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Risk Score</p>
              <p className="text-3xl font-bold text-gray-900">
                {complianceQuestionnaires.length > 0 ? 
                  Math.round(complianceQuestionnaires.reduce((sum, q) => sum + q.score, 0) / complianceQuestionnaires.length) : 0}
              </p>
              <p className="text-xs text-green-600 font-medium">Low risk</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <Gauge className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card border-l-4 border-l-amber-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-3xl font-bold text-gray-900">
                {monitoringAlerts.filter(alert => alert.status === 'active').length}
              </p>
              <p className="text-xs text-amber-600 font-medium">2 high priority</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Risk Assessment Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Risk Distribution Analysis</h3>
              <p className="text-sm text-gray-600 mt-1">Vendor risk categorization based on multiple factors</p>
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={140}
                  paddingAngle={3}
                  dataKey="value"
                  label={({name, value, percent}) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                  labelLine={false}
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    padding: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 space-y-3">
            {riskDistribution.map((risk, index) => (
              <div key={risk.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: risk.color }}
                  ></div>
                  <div>
                    <span className="font-medium text-gray-900">{risk.name}</span>
                    <span className="text-sm text-gray-600 ml-2">Score: {risk.range}</span>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900">{risk.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Vendor Risk Profiles</h3>
              <p className="text-sm text-gray-600 mt-1">Individual vendor risk assessments</p>
            </div>
          </div>

          <div className="space-y-4 max-h-80 overflow-y-auto">
            {vendorData.slice(0, 6).map((vendor, index) => {
              const riskScore = Math.floor(Math.random() * 40) + 60; // Mock risk score
              const riskLevel = getRiskLevel(riskScore);
              
              return (
                <div key={vendor.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-semibold text-gray-700">
                        {vendor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{vendor.name}</h4>
                      <p className="text-sm text-gray-600">{vendor.category} • {vendor.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{riskScore}</div>
                      <div className={`text-sm font-medium ${riskLevel.color}`}>{riskLevel.level} Risk</div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${riskLevel.bg.replace('bg-', 'bg-opacity-100 ')}`} style={{backgroundColor: riskLevel.color.includes('green') ? '#10B981' : riskLevel.color.includes('amber') ? '#F59E0B' : '#EF4444'}}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Compliance Monitoring Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Active Monitoring Alerts</h3>
            <p className="text-sm text-gray-600 mt-1">Real-time compliance and risk monitoring notifications</p>
          </div>
          <div className="flex items-center space-x-3">
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="all">All Alerts</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <button className="btn-secondary text-sm">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Configure Alerts
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {monitoringAlerts.filter(alert => alert.status === 'active').length > 0 ? (
            monitoringAlerts
              .filter(alert => alert.status === 'active')
              .map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-6 rounded-xl border-l-4 transition-all duration-200 hover:shadow-md ${
                    alert.severity === 'high' ? 'border-red-500 bg-red-50 hover:bg-red-100' :
                    alert.severity === 'medium' ? 'border-amber-500 bg-amber-50 hover:bg-amber-100' :
                    'border-blue-500 bg-blue-50 hover:bg-blue-100'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${
                        alert.severity === 'high' ? 'bg-red-100' :
                        alert.severity === 'medium' ? 'bg-amber-100' :
                        'bg-blue-100'
                      }`}>
                        {alert.severity === 'high' ? (
                          <AlertCircle className={`w-5 h-5 ${
                            alert.severity === 'high' ? 'text-red-600' :
                            alert.severity === 'medium' ? 'text-amber-600' :
                            'text-blue-600'
                          }`} />
                        ) : alert.severity === 'medium' ? (
                          <AlertTriangle className="w-5 h-5 text-amber-600" />
                        ) : (
                          <Shield className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">
                            {alert.type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </h4>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                            alert.severity === 'medium' ? 'bg-amber-100 text-amber-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {alert.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-3">{alert.message}</p>
                        
                        <div className="flex items-center space-x-6 text-sm">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">
                              Created: {new Date(alert.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">
                              Assigned to: {alert.assignedTo}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white hover:bg-opacity-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white hover:bg-opacity-50 rounded-lg transition-colors">
                        <ClipboardCheck className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">All Clear!</h3>
              <p className="text-gray-600 mb-6">
                No active compliance or risk alerts at this time. All vendors are meeting monitoring requirements.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <button className="btn-secondary">
                  <Shield className="w-4 h-4 mr-2" />
                  View Alert History
                </button>
                <button className="btn-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Configure Monitoring
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Regulatory Framework Compliance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="card"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Regulatory Framework Compliance</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'SOX Compliance', status: 'compliant', vendors: 24, percentage: 96 },
            { name: 'GDPR Requirements', status: 'compliant', vendors: 23, percentage: 92 },
            { name: 'Anti-Corruption', status: 'review', vendors: 22, percentage: 88 },
            { name: 'Supply Chain Act', status: 'compliant', vendors: 25, percentage: 100 },
            { name: 'ESG Standards', status: 'compliant', vendors: 24, percentage: 96 },
            { name: 'Cyber Security', status: 'warning', vendors: 20, percentage: 80 }
          ].map((framework, index) => (
            <div key={framework.name} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{framework.name}</h4>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  framework.status === 'compliant' ? 'bg-green-100 text-green-800' :
                  framework.status === 'review' ? 'bg-amber-100 text-amber-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {framework.status === 'compliant' ? 'Compliant' :
                   framework.status === 'review' ? 'In Review' : 'Action Required'}
                </span>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{framework.vendors} vendors</span>
                  <span className="font-medium">{framework.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      framework.percentage >= 95 ? 'bg-green-500' :
                      framework.percentage >= 85 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${framework.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-8">
      {/* Analytics Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Performance Analytics & SLA Monitoring</h2>
          <p className="text-gray-600 mt-1">Comprehensive insights into vendor onboarding efficiency and compliance metrics</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="current_year">Current Year</option>
            <option value="last_year">Last Year</option>
            <option value="quarter">This Quarter</option>
            <option value="month">This Month</option>
          </select>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Analytics
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Avg Processing Time</p>
              <div className="flex items-baseline space-x-2">
                <p className="text-3xl font-bold text-blue-700">{analytics.slaMetrics.averageOnboardingTime}</p>
                <span className="text-sm text-blue-600">days</span>
              </div>
              <div className="flex items-center mt-2">
                <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600 font-medium">-15% vs target</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-blue-500 text-white">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 bg-white bg-opacity-50 rounded-lg p-2">
            <div className="flex justify-between text-xs text-blue-700 mb-1">
              <span>Target: 15d</span>
              <span>Industry: 18d</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-1.5">
              <div 
                className="bg-blue-500 h-1.5 rounded-full"
                style={{ width: `${Math.min((15 / analytics.slaMetrics.averageOnboardingTime) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Success Rate</p>
              <div className="flex items-baseline space-x-2">
                <p className="text-3xl font-bold text-green-700">{analytics.slaMetrics.onboardingSuccessRate}</p>
                <span className="text-sm text-green-600">%</span>
              </div>
              <div className="flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600 font-medium">+3% vs target</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-green-500 text-white">
              <Target className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 bg-white bg-opacity-50 rounded-lg p-2">
            <div className="flex justify-between text-xs text-green-700 mb-1">
              <span>Target: 90%</span>
              <span>Industry: 85%</span>
            </div>
            <div className="w-full bg-green-200 rounded-full h-1.5">
              <div 
                className="bg-green-500 h-1.5 rounded-full"
                style={{ width: `${analytics.slaMetrics.onboardingSuccessRate}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Satisfaction Score</p>
              <div className="flex items-baseline space-x-2">
                <p className="text-3xl font-bold text-purple-700">{analytics.slaMetrics.overallSatisfactionScore}</p>
                <span className="text-sm text-purple-600">/5.0</span>
              </div>
              <div className="flex items-center mt-2">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-xs text-purple-600 font-medium">Excellent rating</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-purple-500 text-white">
              <Award className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 bg-white bg-opacity-50 rounded-lg p-2">
            <div className="flex justify-between text-xs text-purple-700 mb-1">
              <span>Target: 4.0</span>
              <span>Industry: 3.8</span>
            </div>
            <div className="w-full bg-purple-200 rounded-full h-1.5">
              <div 
                className="bg-purple-500 h-1.5 rounded-full"
                style={{ width: `${(analytics.slaMetrics.overallSatisfactionScore / 5) * 100}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-amber-900">Document Processing</p>
              <div className="flex items-baseline space-x-2">
                <p className="text-3xl font-bold text-amber-700">{analytics.slaMetrics.documentProcessingTime || 3}</p>
                <span className="text-sm text-amber-600">days</span>
              </div>
              <div className="flex items-center mt-2">
                <Zap className="w-4 h-4 text-amber-500 mr-1" />
                <span className="text-xs text-amber-600 font-medium">Automated 80%</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-500 text-white">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 bg-white bg-opacity-50 rounded-lg p-2">
            <div className="flex justify-between text-xs text-amber-700 mb-1">
              <span>Target: 3d</span>
              <span>Manual: 7d</span>
            </div>
            <div className="w-full bg-amber-200 rounded-full h-1.5">
              <div 
                className="bg-amber-500 h-1.5 rounded-full"
                style={{ width: `${Math.min((3 / (analytics.slaMetrics.documentProcessingTime || 3)) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Advanced Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Processing Time Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Processing Time Trends</h3>
              <p className="text-sm text-gray-600 mt-1">Monthly average onboarding duration and efficiency</p>
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis 
                  yAxisId="left"
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  label={{ value: 'Days', angle: -90, position: 'insideLeft' }}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right"
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  label={{ value: 'Success Rate (%)', angle: 90, position: 'insideRight' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    padding: '12px'
                  }}
                />
                <Bar 
                  yAxisId="left"
                  dataKey="avgTime" 
                  fill="#3B82F6" 
                  radius={[4, 4, 0, 0]}
                  name="Avg Processing Time (days)"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="successRate" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                  name="Success Rate (%)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Volume Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Volume Analysis</h3>
              <p className="text-sm text-gray-600 mt-1">Application vs completion trends over time</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="flex items-center text-sm">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                Applications
              </span>
              <span className="flex items-center text-sm">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Completed
              </span>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    padding: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="applications" 
                  stackId="1" 
                  stroke="#3B82F6" 
                  fill="#3B82F6" 
                  fillOpacity={0.6} 
                  name="Applications" 
                />
                <Area 
                  type="monotone" 
                  dataKey="completed" 
                  stackId="2" 
                  stroke="#10B981" 
                  fill="#10B981" 
                  fillOpacity={0.8} 
                  name="Completed" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Performance Benchmarking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Performance Benchmarking</h3>
            <p className="text-sm text-gray-600 mt-1">Comparison against industry standards and internal targets</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="btn-secondary text-sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              Detailed Report
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              metric: 'Onboarding Velocity',
              current: '12.5',
              target: '15.0',
              industry: '18.2',
              unit: 'days',
              trend: 'down',
              status: 'excellent'
            },
            {
              metric: 'First-Pass Success',
              current: '87',
              target: '85',
              industry: '78',
              unit: '%',
              trend: 'up',
              status: 'good'
            },
            {
              metric: 'Document Automation',
              current: '82',
              target: '80',
              industry: '65',
              unit: '%',
              trend: 'up',
              status: 'excellent'
            },
            {
              metric: 'Vendor Satisfaction',
              current: '4.6',
              target: '4.0',
              industry: '3.8',
              unit: '/5',
              trend: 'up',
              status: 'excellent'
            }
          ].map((benchmark, index) => (
            <div key={benchmark.metric} className="bg-gray-50 rounded-xl p-6">
              <div className="text-center mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">{benchmark.metric}</h4>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {benchmark.current}
                  <span className="text-lg text-gray-600">{benchmark.unit}</span>
                </div>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  benchmark.status === 'excellent' ? 'bg-green-100 text-green-800' :
                  benchmark.status === 'good' ? 'bg-blue-100 text-blue-800' :
                  'bg-amber-100 text-amber-800'
                }`}>
                  {benchmark.trend === 'up' ? (
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {benchmark.status === 'excellent' ? 'Exceeds Target' : 
                   benchmark.status === 'good' ? 'Meets Target' : 'Below Target'}
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Target:</span>
                  <span className="font-medium">{benchmark.target}{benchmark.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Industry Avg:</span>
                  <span className="font-medium">{benchmark.industry}{benchmark.unit}</span>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      benchmark.status === 'excellent' ? 'bg-green-500' :
                      benchmark.status === 'good' ? 'bg-blue-500' : 'bg-amber-500'
                    }`}
                    style={{ 
                      width: `${Math.min(
                        (parseFloat(benchmark.current) / Math.max(parseFloat(benchmark.target), parseFloat(benchmark.industry))) * 100, 
                        100
                      )}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Operational Efficiency Matrix */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Resource Utilization</h3>
          <div className="space-y-4">
            {[
              { resource: 'Review Team Capacity', utilization: 78, capacity: 'High', trend: 'stable' },
              { resource: 'Document Processing', utilization: 85, capacity: 'Optimal', trend: 'up' },
              { resource: 'Compliance Verification', utilization: 62, capacity: 'Normal', trend: 'down' },
              { resource: 'Risk Assessment', utilization: 71, capacity: 'Normal', trend: 'up' }
            ].map((resource, index) => (
              <div key={resource.resource} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{resource.resource}</span>
                    <span className="text-sm font-semibold text-gray-700">{resource.utilization}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        resource.utilization >= 80 ? 'bg-amber-500' :
                        resource.utilization >= 60 ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${resource.utilization}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-medium ${
                      resource.capacity === 'High' ? 'text-amber-600' :
                      resource.capacity === 'Optimal' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {resource.capacity} Capacity
                    </span>
                    <span className="text-gray-500">
                      {resource.trend === 'up' ? '↗' : resource.trend === 'down' ? '↘' : '→'} {resource.trend}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Cost Efficiency Analysis</h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-700">$2,450</div>
                <div className="text-sm text-blue-600">Cost per Onboarding</div>
                <div className="text-xs text-green-600 mt-1">-18% vs target</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-700">$18,200</div>
                <div className="text-sm text-green-600">Total Savings YTD</div>
                <div className="text-xs text-green-600 mt-1">+24% vs plan</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Automation ROI</span>
                <span className="text-sm font-semibold text-gray-900">340%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Process Efficiency</span>
                <span className="text-sm font-semibold text-gray-900">87%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Resource Optimization</span>
                <span className="text-sm font-semibold text-gray-900">92%</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">Projected Annual Savings</div>
                <div className="text-3xl font-bold text-green-600">$87,500</div>
                <div className="text-sm text-gray-600 mt-1">Based on current efficiency trends</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const tabs = [
    { 
      id: 'overview', 
      name: 'Executive Overview', 
      icon: BarChart3,
      description: 'Key metrics and performance summary'
    },
    { 
      id: 'requests', 
      name: 'Onboarding Pipeline', 
      icon: Users,
      description: 'Active vendor onboarding requests'
    },
    { 
      id: 'compliance', 
      name: 'Risk & Compliance', 
      icon: Shield,
      description: 'Regulatory compliance and risk management'
    },
    { 
      id: 'analytics', 
      name: 'Performance Analytics', 
      icon: Activity,
      description: 'Advanced analytics and SLA monitoring'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Network className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">Vendor Onboarding Center</h1>
                <p className="text-lg text-gray-600 mt-2">
                  Intelligent P2P vendor management with automated workflows and AI-driven insights
                </p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                    System Operational
                  </span>
                  <span className="text-sm text-gray-500">
                    Last updated: {new Date().toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 lg:mt-0 flex flex-col sm:flex-row gap-3">
              <button 
                onClick={handleRefresh}
                className="btn-secondary"
                disabled={refreshing}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh Data
              </button>
              <button className="btn-secondary">
                <Download className="w-4 h-4 mr-2" />
                Export Dashboard
              </button>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Vendor Request
              </button>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2"
        >
          <nav className="flex space-x-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 group transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className={`flex flex-col items-center space-y-2 p-4 rounded-xl transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary-50 border-2 border-primary-200'
                    : 'border-2 border-transparent hover:bg-gray-50'
                }`}>
                  <tab.icon className={`w-6 h-6 transition-transform duration-200 ${
                    activeTab === tab.id ? 'scale-110' : 'group-hover:scale-105'
                  }`} />
                  <div className="text-center">
                    <div className="text-sm font-semibold">{tab.name}</div>
                    <div className="text-xs opacity-75 hidden sm:block">{tab.description}</div>
                  </div>
                </div>
                
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-500 bg-opacity-5 rounded-xl border-2 border-primary-500"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && renderOverviewTab()}
            {activeTab === 'requests' && renderRequestsTab()}
            {activeTab === 'compliance' && renderComplianceTab()}
            {activeTab === 'analytics' && renderAnalyticsTab()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default VendorOnboardingDashboard;