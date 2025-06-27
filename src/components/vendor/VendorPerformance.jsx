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
  LineChart,
  Line,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';
import { Star, TrendingUp, TrendingDown, AlertCircle, Award, Shield, Calendar, DollarSign } from 'lucide-react';

function VendorPerformance({ vendor }) {
  const [timeframe, setTimeframe] = useState('3years');
  
  // Get yearly data based on timeframe
  const getYearlyData = () => {
    if (!vendor.yearlyData) return [];
    
    const years = Object.keys(vendor.yearlyData).sort().reverse();
    const limitedYears = timeframe === '1year' ? years.slice(0, 1) :
                        timeframe === '2years' ? years.slice(0, 2) :
                        years; // 3years or all
    
    return limitedYears.map(year => ({
      year,
      ...vendor.yearlyData[year]
    }));
  };
  
  const yearlyData = getYearlyData();
  
  // Performance metrics with historical context
  const performanceMetrics = [
    { name: 'On-Time Delivery', value: vendor.performance.onTimeDelivery, target: 95 },
    { name: 'Quality Rating', value: vendor.performance.qualityRating * 20, target: 90 },
    { name: 'Responsiveness', value: vendor.performance.responsiveness * 20, target: 85 },
    { name: 'Invoice Accuracy', value: vendor.performance.invoiceAccuracy, target: 95 },
    { name: 'Price Competitiveness', value: vendor.performance.priceCompetitiveness, target: 80 }
  ];
  
  // Monthly trend data (simulated for current year)
  const monthlyTrendData = [
    { month: 'Jan', onTime: vendor.performance.onTimeDelivery - 3, quality: vendor.performance.qualityRating - 0.2, spend: yearlyData[0]?.spend / 12 || 0 },
    { month: 'Feb', onTime: vendor.performance.onTimeDelivery - 2, quality: vendor.performance.qualityRating - 0.1, spend: yearlyData[0]?.spend / 12 || 0 },
    { month: 'Mar', onTime: vendor.performance.onTimeDelivery - 1, quality: vendor.performance.qualityRating, spend: yearlyData[0]?.spend / 12 || 0 },
    { month: 'Apr', onTime: vendor.performance.onTimeDelivery + 1, quality: vendor.performance.qualityRating + 0.1, spend: yearlyData[0]?.spend / 12 || 0 },
    { month: 'May', onTime: vendor.performance.onTimeDelivery, quality: vendor.performance.qualityRating, spend: yearlyData[0]?.spend / 12 || 0 },
    { month: 'Jun', onTime: vendor.performance.onTimeDelivery + 2, quality: vendor.performance.qualityRating + 0.1, spend: yearlyData[0]?.spend / 12 || 0 }
  ];
  
  // Risk assessment data
  const riskData = vendor.riskFactors ? [
    { name: 'Financial Stability', value: vendor.riskFactors.financial === 'low' ? 90 : vendor.riskFactors.financial === 'medium' ? 70 : 40 },
    { name: 'Compliance', value: vendor.riskFactors.compliance === 'low' ? 95 : vendor.riskFactors.compliance === 'medium' ? 75 : 50 },
    { name: 'Geographical Risk', value: vendor.riskFactors.geographical === 'low' ? 85 : vendor.riskFactors.geographical === 'medium' ? 65 : 35 },
    { name: 'Supply Chain', value: vendor.riskFactors.supplyChain === 'low' ? 90 : vendor.riskFactors.supplyChain === 'medium' ? 70 : 45 }
  ] : [];
  
  // Calculate overall score
  const overallScore = Math.round(
    (vendor.performance.onTimeDelivery + 
    (vendor.performance.qualityRating * 20) + 
    (vendor.performance.responsiveness * 20) + 
    vendor.performance.invoiceAccuracy + 
    vendor.performance.priceCompetitiveness) / 5
  );
  
  // Get score color
  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };
  
  // Get risk status color
  const getRiskStatusColor = (status) => {
    switch (status) {
      case 'low': return 'bg-emerald-100 text-emerald-800';
      case 'medium': return 'bg-amber-100 text-amber-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Calculate year-over-year improvements
  const getYearOverYearChange = (metric) => {
    if (yearlyData.length < 2) return null;
    const current = yearlyData[0][metric];
    const previous = yearlyData[1][metric];
    const change = ((current - previous) / previous * 100).toFixed(1);
    return { change: parseFloat(change), isPositive: change > 0 };
  };
  
  // Spending distribution by category (simulated)
  const spendingByCategory = [
    { name: 'Hardware', value: 45, color: '#3B82F6' },
    { name: 'Software', value: 30, color: '#10B981' },
    { name: 'Services', value: 15, color: '#F59E0B' },
    { name: 'Maintenance', value: 10, color: '#EF4444' }
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Vendor Performance Analysis</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setTimeframe('1year')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === '1year' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            1 Year
          </button>
          <button 
            onClick={() => setTimeframe('2years')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === '2years' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            2 Years
          </button>
          <button 
            onClick={() => setTimeframe('3years')}
            className={`px-3 py-1 text-sm rounded-md ${timeframe === '3years' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'}`}
          >
            3 Years
          </button>
        </div>
      </div>
      
      {/* Overall Score and Key Metrics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col lg:flex-row items-center">
          <div className="flex-shrink-0 mb-4 lg:mb-0 lg:mr-8">
            <div className="relative w-40 h-40">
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
                <text x="18" y="20.5" className={`text-6xl font-bold ${getScoreColor(overallScore)}`} textAnchor="middle">
                  {overallScore}
                </text>
              </svg>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Overall Performance Score</h3>
            <p className="text-gray-600 mb-4">Comprehensive evaluation based on delivery, quality, responsiveness, accuracy, and pricing</p>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{vendor.totalOrders}</div>
                <div className="text-sm text-gray-600">Total Orders</div>
                {getYearOverYearChange('orders') && (
                  <div className={`text-xs ${getYearOverYearChange('orders').isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {getYearOverYearChange('orders').isPositive ? '+' : ''}{getYearOverYearChange('orders').change}% YoY
                  </div>
                )}
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">${(vendor.totalSpend / 1000).toFixed(0)}K</div>
                <div className="text-sm text-gray-600">Total Spend</div>
                {getYearOverYearChange('spend') && (
                  <div className={`text-xs ${getYearOverYearChange('spend').isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {getYearOverYearChange('spend').isPositive ? '+' : ''}{getYearOverYearChange('spend').change}% YoY
                  </div>
                )}
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{vendor.performance.onTimeDelivery}%</div>
                <div className="text-sm text-gray-600">On-Time Delivery</div>
                {getYearOverYearChange('onTimeDelivery') && (
                  <div className={`text-xs ${getYearOverYearChange('onTimeDelivery').isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {getYearOverYearChange('onTimeDelivery').isPositive ? '+' : ''}{getYearOverYearChange('onTimeDelivery').change}% YoY
                  </div>
                )}
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{vendor.performance.qualityRating}/5</div>
                <div className="text-sm text-gray-600">Quality Rating</div>
                {getYearOverYearChange('qualityRating') && (
                  <div className={`text-xs ${getYearOverYearChange('qualityRating').isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {getYearOverYearChange('qualityRating').isPositive ? '+' : ''}{getYearOverYearChange('qualityRating').change}% YoY
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Historical Performance Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Historical Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="onTimeDelivery" stroke="#10B981" strokeWidth={2} name="On-Time Delivery %" />
                <Line yAxisId="right" type="monotone" dataKey="qualityRating" stroke="#3B82F6" strokeWidth={2} name="Quality Rating" />
                <Line yAxisId="left" type="monotone" dataKey="issues" stroke="#EF4444" strokeWidth={2} name="Issues Count" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spend & Savings Analysis</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value, name) => [
                  name === 'spend' ? `$${value.toLocaleString()}` : `$${value.toLocaleString()}`,
                  name === 'spend' ? 'Total Spend' : 'Cost Savings'
                ]} />
                <Legend />
                <Area type="monotone" dataKey="spend" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} name="Total Spend" />
                <Area type="monotone" dataKey="savings" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Cost Savings" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Performance Metrics Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius={90} data={performanceMetrics}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Current Performance" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                <Radar name="Target" dataKey="target" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment</h3>
          {riskData.length > 0 ? (
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis dataKey="name" type="category" width={120} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Risk Score']} />
                  <Bar dataKey="value" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="text-center py-8">
              <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Risk assessment data not available</p>
            </div>
          )}
        </motion.div>
      </div>
      
      {/* Business Information and Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
          {vendor.businessInfo ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">Founded</span>
                  <p className="text-gray-900">{vendor.businessInfo.yearFounded}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Employees</span>
                  <p className="text-gray-900">{vendor.businessInfo.employees}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Annual Revenue</span>
                  <p className="text-gray-900">{vendor.businessInfo.annualRevenue}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Tax ID</span>
                  <p className="text-gray-900">{vendor.businessInfo.taxId}</p>
                </div>
              </div>
              
              {vendor.businessInfo.website && (
                <div>
                  <span className="text-sm font-medium text-gray-500">Website</span>
                  <p className="text-blue-600 hover:text-blue-800">
                    <a href={vendor.businessInfo.website} target="_blank" rel="noopener noreferrer">
                      {vendor.businessInfo.website}
                    </a>
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-600">Business information not available</p>
          )}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Certifications & Compliance</h3>
          {vendor.certifications && vendor.certifications.length > 0 ? (
            <div className="space-y-3">
              {vendor.certifications.map((cert, index) => (
                <div key={index} className="flex items-center">
                  <Award className="w-5 h-5 text-yellow-500 mr-3" />
                  <span className="text-gray-900">{cert}</span>
                </div>
              ))}
              
              {vendor.riskFactors && (
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Risk Factors</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(vendor.riskFactors).map(([factor, level]) => (
                      <div key={factor} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 capitalize">{factor.replace(/([A-Z])/g, ' $1')}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getRiskStatusColor(level)}`}>
                          {level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-600">No certifications on file</p>
          )}
        </motion.div>
      </div>
      
      {/* Monthly Trends (Current Year) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Year Monthly Trends</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" orientation="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="onTime" stroke="#10B981" strokeWidth={2} name="On-Time Delivery %" />
              <Line yAxisId="right" type="monotone" dataKey="quality" stroke="#3B82F6" strokeWidth={2} name="Quality Rating" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
      
      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Strategic Recommendations</h3>
        
        <div className="space-y-4">
          {overallScore >= 90 && (
            <div className="bg-green-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Star className="h-5 w-5 text-green-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-800">Preferred Vendor Status</h3>
                  <div className="mt-2 text-sm text-green-700">
                    <p>This vendor qualifies for preferred status. Consider increasing order volume and establishing long-term contracts.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {vendor.performance.onTimeDelivery >= 95 && (
            <div className="bg-blue-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Excellent Delivery Performance</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Outstanding on-time delivery record. Consider this vendor for time-critical orders.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {vendor.performance.priceCompetitiveness < 80 && (
            <div className="bg-amber-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <DollarSign className="h-5 w-5 text-amber-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-amber-800">Price Optimization Opportunity</h3>
                  <div className="mt-2 text-sm text-amber-700">
                    <p>Consider negotiating better pricing or exploring volume discounts to improve cost competitiveness.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {vendor.riskFactors && Object.values(vendor.riskFactors).includes('high') && (
            <div className="bg-red-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Risk Mitigation Required</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>High risk factors identified. Develop contingency plans and consider diversifying supplier base.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-gray-800">Next Review</h3>
                <div className="mt-2 text-sm text-gray-700">
                  <p>Schedule quarterly business review to discuss performance improvements and strategic partnership opportunities.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default VendorPerformance;