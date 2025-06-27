import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Calendar, 
  Download, 
  CheckCircle,
  Clock,
  Package,
  Star,
  AlertTriangle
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
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { useAuthStore } from '../../stores/authStore';

function VendorPerformanceReport() {
  const { user } = useAuthStore();
  const [timeframe, setTimeframe] = useState('6months');
  
  // Performance metrics
  const performanceMetrics = [
    { name: 'On-Time Delivery', value: 95, target: 95 },
    { name: 'Quality Rating', value: 96, target: 90 }, // 4.8/5 converted to percentage
    { name: 'Responsiveness', value: 90, target: 85 }, // 4.5/5 converted to percentage
    { name: 'Price Competitiveness', value: 88, target: 80 },
    { name: 'Invoice Accuracy', value: 98, target: 95 }
  ];
  
  // Delivery performance over time
  const deliveryData = [
    { month: 'Jan', onTime: 92, late: 8 },
    { month: 'Feb', onTime: 94, late: 6 },
    { month: 'Mar', onTime: 90, late: 10 },
    { month: 'Apr', onTime: 96, late: 4 },
    { month: 'May', onTime: 98, late: 2 },
    { month: 'Jun', onTime: 95, late: 5 }
  ];
  
  // Quality issues over time
  const qualityData = [
    { month: 'Jan', rating: 4.7 },
    { month: 'Feb', rating: 4.6 },
    { month: 'Mar', rating: 4.8 },
    { month: 'Apr', rating: 4.9 },
    { month: 'May', rating: 5.0 },
    { month: 'Jun', rating: 4.8 }
  ];
  
  // Order volume over time
  const orderData = [
    { month: 'Jan', orders: 5, value: 12500 },
    { month: 'Feb', orders: 4, value: 9800 },
    { month: 'Mar', orders: 6, value: 15200 },
    { month: 'Apr', orders: 3, value: 8700 },
    { month: 'May', orders: 5, value: 11300 },
    { month: 'Jun', orders: 7, value: 14500 }
  ];
  
  // Calculate overall score
  const overallScore = Math.round(
    (performanceMetrics.reduce((sum, metric) => sum + metric.value, 0)) / performanceMetrics.length
  );
  
  // Get score color
  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };
  
  // Improvement areas
  const improvementAreas = [
    {
      area: 'Documentation Completeness',
      description: 'Ensure all shipping documents are complete and accurate',
      impact: 'medium'
    },
    {
      area: 'Response Time',
      description: 'Aim to respond to inquiries within 24 hours',
      impact: 'low'
    }
  ];
  
  // Strengths
  const strengths = [
    {
      area: 'Product Quality',
      description: 'Consistently high quality products with minimal defects',
      impact: 'high'
    },
    {
      area: 'Invoice Accuracy',
      description: 'Invoices consistently match purchase orders with no discrepancies',
      impact: 'high'
    },
    {
      area: 'On-Time Delivery',
      description: 'Excellent track record of meeting delivery deadlines',
      impact: 'high'
    }
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Performance Report</h1>
          <p className="text-gray-600 mt-2">Track and analyze your performance metrics</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="input"
          >
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </motion.div>

      {/* Overall Score */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row items-center">
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <div className="relative w-32 h-32">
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
                  stroke={overallScore >= 90 ? '#10B981' : overallScore >= 80 ? '#3B82F6' : overallScore >= 70 ? '#F59E0B' : '#EF4444'}
                  strokeWidth="3"
                  strokeDasharray={`${overallScore}, 100`}
                />
                <text x="18" y="20.5" className={`text-5xl font-bold ${getScoreColor(overallScore)}`} textAnchor="middle">
                  {overallScore}
                </text>
              </svg>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Overall Performance Score</h3>
            <p className="text-gray-600 mb-4">Based on delivery, quality, responsiveness, price, and compliance metrics</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                30 Orders
              </div>
              <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                $72,000 Total Value
              </div>
              <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                95% On-Time
              </div>
              <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                4.8/5 Quality
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius={90} data={performanceMetrics}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Performance" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                <Radar name="Target" dataKey="target" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                <Legend />
                <Tooltip formatter={(value) => [`${value}%`, '']} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryData} stackOffset="expand" barSize={30}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(tick) => `${tick}%`} />
                <Tooltip formatter={(value) => [`${value}%`, '']} />
                <Legend />
                <Bar dataKey="onTime" name="On Time" stackId="a" fill="#10B981" />
                <Bar dataKey="late" name="Late" stackId="a" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Quality and Order Volume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Rating</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={qualityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 5]} />
                <Tooltip formatter={(value) => [`${value}/5`, 'Rating']} />
                <Line type="monotone" dataKey="rating" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Volume</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="orders" name="Number of Orders" fill="#8884d8" />
                <Bar yAxisId="right" dataKey="value" name="Order Value ($)" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Strengths and Improvement Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Strengths</h3>
          <div className="space-y-4">
            {strengths.map((item, index) => (
              <div key={index} className="flex">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">{item.area}</h4>
                  <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  <div className="mt-1">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.impact === 'high' ? 'bg-green-100 text-green-800' :
                      item.impact === 'medium' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {item.impact.charAt(0).toUpperCase() + item.impact.slice(1)} Impact
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Improvement Areas</h3>
          <div className="space-y-4">
            {improvementAreas.map((item, index) => (
              <div key={index} className="flex">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">{item.area}</h4>
                  <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  <div className="mt-1">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.impact === 'high' ? 'bg-red-100 text-red-800' :
                      item.impact === 'medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {item.impact.charAt(0).toUpperCase() + item.impact.slice(1)} Impact
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {improvementAreas.length === 0 && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Improvement Areas</h3>
              <p className="text-gray-600">
                Great job! We don't have any specific improvement recommendations at this time.
              </p>
            </div>
          )}
        </motion.div>
      </div>
      
      {/* Performance Trends */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Trends</h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">On-Time Delivery Trend</h4>
            <div className="h-12">
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '95%' }}></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-900">95%</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-500">Previous: 92%</span>
                <span className="text-xs text-green-600">+3%</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quality Rating Trend</h4>
            <div className="h-12">
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '96%' }}></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-900">4.8/5</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-500">Previous: 4.7/5</span>
                <span className="text-xs text-green-600">+0.1</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Response Time Trend</h4>
            <div className="h-12">
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '90%' }}></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-900">4.5/5</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-500">Previous: 4.3/5</span>
                <span className="text-xs text-green-600">+0.2</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Invoice Accuracy Trend</h4>
            <div className="h-12">
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '98%' }}></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-900">98%</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-500">Previous: 97%</span>
                <span className="text-xs text-green-600">+1%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
        
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <TrendingUp className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Maintain Strong Performance</h3>
                <div className="mt-2 text-sm text-blue-700">
                  <p>Your overall performance is excellent. Continue maintaining your high standards in delivery and quality.</p>
                </div>
              </div>
            </div>
          </div>
          
          {improvementAreas.length > 0 && (
            <div className="bg-amber-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-amber-800">Focus on Documentation</h3>
                  <div className="mt-2 text-sm text-amber-700">
                    <p>Ensure all shipping documents are complete and accurate to avoid processing delays.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="bg-green-50 p-4 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <Star className="h-5 w-5 text-green-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">Preferred Vendor Status</h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>Based on your consistent performance, you qualify for preferred vendor status which may lead to increased order volume.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default VendorPerformanceReport;