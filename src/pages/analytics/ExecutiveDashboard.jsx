import { useState } from 'react';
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
  AreaChart,
  Area
} from 'recharts';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Clock, 
  Calendar, 
  Download, 
  Filter,
  Zap,
  AlertCircle,
  CheckCircle,
  FileText,
  ShoppingCart,
  Package,
  CreditCard,
  Share2
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function ExecutiveDashboard() {
  const { getDashboardStats, vendors, purchaseOrders, invoices } = useProcurementStore();
  const stats = getDashboardStats();
  const [timeframe, setTimeframe] = useState('year');
  const [isExporting, setIsExporting] = useState(false);

  // Spending by category data
  const categoryData = [
    { name: 'Technology', value: 45, amount: 234000, color: '#3B82F6' },
    { name: 'Office Supplies', value: 25, amount: 130000, color: '#10B981' },
    { name: 'Marketing', value: 15, amount: 78000, color: '#F59E0B' },
    { name: 'Maintenance', value: 15, amount: 78000, color: '#EF4444' },
  ];
  
  // Monthly spending data
  const spendingData = [
    { month: 'Jan', amount: 45000, budget: 50000, savings: 5000 },
    { month: 'Feb', amount: 52000, budget: 50000, savings: 3000 },
    { month: 'Mar', amount: 48000, budget: 50000, savings: 6000 },
    { month: 'Apr', amount: 61000, budget: 55000, savings: 2000 },
    { month: 'May', amount: 55000, budget: 55000, savings: 4000 },
    { month: 'Jun', amount: 67000, budget: 60000, savings: 3000 },
    { month: 'Jul', amount: 62000, budget: 60000, savings: 5000 },
    { month: 'Aug', amount: 58000, budget: 60000, savings: 7000 },
    { month: 'Sep', amount: 63000, budget: 65000, savings: 6000 },
    { month: 'Oct', amount: 59000, budget: 65000, savings: 8000 },
    { month: 'Nov', amount: 68000, budget: 65000, savings: 4000 },
    { month: 'Dec', amount: 72000, budget: 70000, savings: 3000 },
  ];
  
  // Department spending data
  const departmentData = [
    { name: 'IT', spend: 234000, budget: 250000 },
    { name: 'Operations', spend: 185000, budget: 200000 },
    { name: 'Marketing', spend: 78000, budget: 80000 },
    { name: 'Sales', spend: 65000, budget: 70000 },
    { name: 'HR', spend: 42000, budget: 50000 },
    { name: 'Finance', spend: 19000, budget: 25000 },
  ];
  
  // Vendor performance data
  const vendorPerformanceData = [
    { vendor: 'TechSupply Inc.', onTime: 95, quality: 4.8, spend: 485000 },
    { vendor: 'Global Electronics', onTime: 88, quality: 4.5, spend: 320000 },
    { vendor: 'Office Plus', onTime: 98, quality: 4.9, spend: 125000 },
    { vendor: 'Industrial Supply Co.', onTime: 75, quality: 3.9, spend: 195000 },
  ];
  
  // KPI cards
  const kpiCards = [
    {
      title: 'Total Spend YTD',
      value: `$${stats.totalSpend.toLocaleString()}`,
      change: '+8.5%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-blue-500',
      details: {
        thisMonth: '$72,000',
        lastMonth: '$68,000',
        budget: '$70,000',
        remaining: '$2,000'
      }
    },
    {
      title: 'Cost Savings',
      value: '$56,000',
      change: '+12.2%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'bg-green-500',
      details: {
        earlyPayment: '$12,500',
        negotiated: '$28,000',
        consolidation: '$15,500'
      }
    },
    {
      title: 'Avg. Processing Time',
      value: '3.2 days',
      change: '-15.3%',
      changeType: 'decrease',
      icon: Clock,
      color: 'bg-purple-500',
      details: {
        requisition: '1.2 days',
        approval: '0.8 days',
        po: '1.2 days'
      }
    },
    {
      title: 'Active Vendors',
      value: stats.activeVendors.toString(),
      change: '+3.8%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-amber-500',
      details: {
        preferred: '6',
        strategic: '8',
        standard: '10'
      }
    }
  ];

  const handleExport = () => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Executive Dashboard</h1>
          <p className="text-gray-600 mt-2">High-level procurement metrics and KPI tracking</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="input"
          >
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
            <option value="custom">Custom Range</option>
          </select>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="btn-secondary"
          >
            {isExporting ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export
              </>
            )}
          </button>
          <button className="btn-primary">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {kpiCards.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            whileHover={{ y: -2, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${kpi.color}`}>
                <kpi.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                <div className="flex items-center mt-1">
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                  <div className={`flex items-center ml-2 text-sm ${
                    kpi.changeType === 'increase' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {kpi.changeType === 'increase' ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    {kpi.change}
                  </div>
                </div>
              </div>
            </div>
            
            {/* KPI Details */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(kpi.details).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-xs text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-xs font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Spending vs Budget Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Spending vs Budget</h2>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                <span className="text-xs text-gray-600">Actual</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
                <span className="text-xs text-gray-600">Budget</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Bar dataKey="amount" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="budget" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Spending by Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Spending by Category</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name, props) => [`$${props.payload.amount.toLocaleString()}`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {categoryData.map((category) => (
              <div key={category.name} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: category.color }}
                />
                <div>
                  <span className="text-sm font-medium text-gray-900">{category.name}</span>
                  <p className="text-xs text-gray-600">${category.amount.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Department Spending and Savings Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Department Spending</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={departmentData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Bar dataKey="spend" fill="#3B82F6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="budget" fill="#E5E7EB" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Savings Trend</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Area type="monotone" dataKey="savings" stroke="#10B981" fill="#D1FAE5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Procurement Process Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Procurement Process Metrics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-3">
              <FileText className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="font-medium text-gray-900">Requisitions</h3>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Processing Time</span>
                  <span className="font-medium text-gray-900">1.2 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Approval Rate</span>
                  <span className="font-medium text-gray-900">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div className="text-center mt-3">
                <span className="text-xs text-gray-500">Target: 1.5 days</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-3">
              <ShoppingCart className="w-5 h-5 text-green-600 mr-2" />
              <h3 className="font-medium text-gray-900">Purchase Orders</h3>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Processing Time</span>
                  <span className="font-medium text-gray-900">0.8 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-medium text-gray-900">98%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '98%' }}></div>
                </div>
              </div>
              <div className="text-center mt-3">
                <span className="text-xs text-gray-500">Target: 1.0 days</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-3">
              <Package className="w-5 h-5 text-amber-600 mr-2" />
              <h3 className="font-medium text-gray-900">Goods Receipt</h3>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Processing Time</span>
                  <span className="font-medium text-gray-900">0.5 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-amber-600 h-1.5 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-medium text-gray-900">95%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-amber-600 h-1.5 rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div className="text-center mt-3">
                <span className="text-xs text-gray-500">Target: 0.5 days</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-3">
              <CreditCard className="w-5 h-5 text-purple-600 mr-2" />
              <h3 className="font-medium text-gray-900">Invoice Processing</h3>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Processing Time</span>
                  <span className="font-medium text-gray-900">1.5 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Auto-Match Rate</span>
                  <span className="font-medium text-gray-900">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div className="text-center mt-3">
                <span className="text-xs text-gray-500">Target: 2.0 days</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-600">
            <Zap className="w-4 h-4 text-amber-500 mr-1" />
            <span>Overall process efficiency has improved by 18% compared to last year.</span>
          </div>
        </div>
      </motion.div>

      {/* Top Vendor Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Vendor Performance</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {vendorPerformanceData.map((vendor) => (
              <div key={vendor.vendor} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-gray-900">{vendor.vendor}</h3>
                  <span className="text-sm text-gray-500">${vendor.spend.toLocaleString()}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">On-Time Delivery</span>
                      <span className="font-medium text-gray-900">{vendor.onTime}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${
                          vendor.onTime >= 90 ? 'bg-green-500' : 
                          vendor.onTime >= 80 ? 'bg-amber-500' : 'bg-red-500'
                        }`} 
                        style={{ width: `${vendor.onTime}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Quality Rating</span>
                      <span className="font-medium text-gray-900">{vendor.quality}/5</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${
                          vendor.quality >= 4.5 ? 'bg-green-500' : 
                          vendor.quality >= 4 ? 'bg-amber-500' : 'bg-red-500'
                        }`} 
                        style={{ width: `${(vendor.quality / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={vendorPerformanceData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="vendor" axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" orientation="left" axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="onTime" name="On-Time %" fill="#3B82F6" />
                <Bar yAxisId="right" dataKey="quality" name="Quality (0-5)" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Alerts and Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Alerts & Insights</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-amber-50 p-4 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-amber-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-amber-800">Budget Alert</h3>
                <div className="mt-2 text-sm text-amber-700">
                  <p>Marketing department is at 95% of their monthly budget with 1 week remaining.</p>
                </div>
                <div className="mt-2">
                  <button className="text-xs font-medium text-amber-800 hover:text-amber-900">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <Zap className="h-5 w-5 text-green-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">Savings Opportunity</h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>Consolidating office supply vendors could save approximately $12,500 annually.</p>
                </div>
                <div className="mt-2">
                  <button className="text-xs font-medium text-green-800 hover:text-green-900">
                    View Analysis
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <TrendingUp className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Performance Improvement</h3>
                <div className="mt-2 text-sm text-blue-700">
                  <p>Invoice processing time has decreased by 15% this quarter due to automation.</p>
                </div>
                <div className="mt-2">
                  <button className="text-xs font-medium text-blue-800 hover:text-blue-900">
                    View Metrics
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <CheckCircle className="h-5 w-5 text-purple-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-purple-800">Compliance Update</h3>
                <div className="mt-2 text-sm text-purple-700">
                  <p>98% of purchases are now going through the approved procurement process.</p>
                </div>
                <div className="mt-2">
                  <button className="text-xs font-medium text-purple-800 hover:text-purple-900">
                    View Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ExecutiveDashboard;