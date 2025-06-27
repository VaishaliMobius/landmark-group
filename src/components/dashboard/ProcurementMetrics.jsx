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
  Line
} from 'recharts';
import { useProcurementStore } from '../../stores/procurementStore';

function ProcurementMetrics() {
  const [timeframe, setTimeframe] = useState('month');
  const { purchaseOrders, invoices, vendors, requisitions } = useProcurementStore();
  
  // Calculate metrics
  const totalSpend = purchaseOrders.reduce((sum, po) => sum + po.total, 0);
  const pendingApprovals = purchaseOrders.filter(po => po.status === 'pending').length;
  const activeVendors = vendors.filter(v => v.status === 'active').length;
  const avgProcessingTime = 5.2; // In days (mock data)
  const earlyPaymentDiscount = 4.5; // Percentage (mock data)
  const complianceRate = 97.8; // Percentage (mock data)
  
  // Spending by category data
  const categoryData = [
    { name: 'Technology', value: 45, color: '#3B82F6' },
    { name: 'Office Supplies', value: 25, color: '#10B981' },
    { name: 'Marketing', value: 15, color: '#F59E0B' },
    { name: 'Maintenance', value: 15, color: '#EF4444' },
  ];
  
  // Monthly spending data
  const spendingData = [
    { month: 'Jan', amount: 45000, budget: 50000 },
    { month: 'Feb', amount: 52000, budget: 50000 },
    { month: 'Mar', amount: 48000, budget: 50000 },
    { month: 'Apr', amount: 61000, budget: 55000 },
    { month: 'May', amount: 55000, budget: 55000 },
    { month: 'Jun', amount: 67000, budget: 60000 },
  ];
  
  // Procurement cycle time data
  const cycleTimeData = [
    { name: 'Requisition to PO', days: 2.3 },
    { name: 'PO to Delivery', days: 12.5 },
    { name: 'Delivery to Invoice', days: 3.8 },
    { name: 'Invoice to Payment', days: 6.2 },
  ];
  
  // Vendor performance data
  const vendorPerformanceData = [
    { vendor: 'TechSupply Inc.', onTime: 95, quality: 4.8, orders: 25 },
    { vendor: 'Global Electronics', onTime: 88, quality: 4.5, orders: 18 },
    { vendor: 'Office Plus', onTime: 98, quality: 4.9, orders: 32 },
    { vendor: 'Industrial Supply Co.', onTime: 75, quality: 3.9, orders: 12 },
  ];
  
  // Approval trend data
  const approvalTrendData = [
    { day: 'Mon', pending: 8, approved: 12 },
    { day: 'Tue', pending: 6, approved: 15 },
    { day: 'Wed', pending: 10, approved: 8 },
    { day: 'Thu', pending: 4, approved: 18 },
    { day: 'Fri', pending: 12, approved: 14 },
    { day: 'Sat', pending: 2, approved: 6 },
    { day: 'Sun', pending: 3, approved: 4 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Procurement Metrics</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setTimeframe('week')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === 'week' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            Week
          </button>
          <button 
            onClick={() => setTimeframe('month')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === 'month' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            Month
          </button>
          <button 
            onClick={() => setTimeframe('quarter')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === 'quarter' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            Quarter
          </button>
          <button 
            onClick={() => setTimeframe('year')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === 'year' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            Year
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-2">Total Spend</h3>
          <p className="text-3xl font-bold text-gray-900">${totalSpend.toLocaleString()}</p>
          <div className="mt-2 text-sm text-green-600">
            <span className="font-medium">↑ 12.5%</span> from last {timeframe}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-2">Avg. Processing Time</h3>
          <p className="text-3xl font-bold text-gray-900">{avgProcessingTime} days</p>
          <div className="mt-2 text-sm text-green-600">
            <span className="font-medium">↓ 8.3%</span> from last {timeframe}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-2">Early Payment Discount</h3>
          <p className="text-3xl font-bold text-gray-900">{earlyPaymentDiscount}%</p>
          <div className="mt-2 text-sm text-green-600">
            <span className="font-medium">↑ 1.2%</span> from last {timeframe}
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending vs Budget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Spending vs Budget</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Bar dataKey="amount" fill="#3B82F6" name="Actual Spend" />
                <Bar dataKey="budget" fill="#E5E7EB" name="Budget" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Spending by Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Spending by Category</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Procurement Cycle Time */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-4">Procurement Cycle Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cycleTimeData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip formatter={(value) => [`${value} days`, '']} />
              <Bar dataKey="days" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Vendor Performance and Approval Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Top Vendor Performance</h3>
          <div className="space-y-4">
            {vendorPerformanceData.map((vendor, index) => (
              <div key={vendor.vendor} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{vendor.vendor}</p>
                  <p className="text-sm text-gray-600">{vendor.orders} orders</p>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="text-center">
                    <p className="font-medium text-gray-900">{vendor.onTime}%</p>
                    <p className="text-gray-600">On-time</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-gray-900">{vendor.quality}/5</p>
                    <p className="text-gray-600">Quality</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Approval Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={approvalTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="pending" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Pending"
                />
                <Line 
                  type="monotone" 
                  dataKey="approved" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Approved"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Compliance and Savings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Compliance Rate</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900">{complianceRate}%</p>
              <p className="text-sm text-gray-600 mt-1">Spend under management</p>
            </div>
            <div className="w-32 h-32 relative">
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
                  stroke="#10B981"
                  strokeWidth="3"
                  strokeDasharray={`${complianceRate}, 100`}
                />
                <text x="18" y="20.5" className="text-5xl font-bold" textAnchor="middle" fill="#10B981">
                  {complianceRate}%
                </text>
              </svg>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="card"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Procurement KPIs</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Active Vendors</span>
                <span className="text-sm font-medium text-gray-700">{activeVendors}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(activeVendors / 50) * 100}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Pending Approvals</span>
                <span className="text-sm font-medium text-gray-700">{pendingApprovals}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${(pendingApprovals / 20) * 100}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Invoice Processing</span>
                <span className="text-sm font-medium text-gray-700">{invoices.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${(invoices.length / 30) * 100}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Requisitions</span>
                <span className="text-sm font-medium text-gray-700">{requisitions.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${(requisitions.length / 40) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProcurementMetrics;