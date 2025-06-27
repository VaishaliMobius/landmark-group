import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Legend,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  Download, 
  Filter, 
  Zap, 
  AlertTriangle, 
  DollarSign,
  BarChart3,
  Settings,
  RefreshCw,
  Search,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Users
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function PredictiveAnalytics() {
  const { purchaseOrders, vendors } = useProcurementStore();
  const [timeframe, setTimeframe] = useState('year');
  const [isLoading, setIsLoading] = useState(true);
  const [forecastData, setForecastData] = useState([]);
  const [priceData, setPriceData] = useState([]);
  const [demandData, setDemandData] = useState([]);
  const [riskData, setRiskData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Technology');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Simulate API call to get forecast data
    setIsLoading(true);
    setTimeout(() => {
      generateForecastData();
      generatePriceData();
      generateDemandData();
      generateRiskData();
      setIsLoading(false);
    }, 1500);
  }, [timeframe, selectedCategory]);

  const generateForecastData = () => {
    // Generate spending forecast data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    
    const data = [];
    
    // Historical data (past months)
    for (let i = 0; i < 6; i++) {
      const monthIndex = (currentMonth - 5 + i) % 12;
      data.push({
        month: months[monthIndex],
        actual: 45000 + Math.floor(Math.random() * 25000),
        forecast: null,
        lower: null,
        upper: null,
        isForecast: false
      });
    }
    
    // Current month (partial actual, partial forecast)
    data.push({
      month: months[currentMonth],
      actual: 58000,
      forecast: 62000,
      lower: 58000,
      upper: 66000,
      isForecast: true
    });
    
    // Future months (forecast only)
    for (let i = 1; i <= 6; i++) {
      const monthIndex = (currentMonth + i) % 12;
      const forecastValue = 60000 + Math.floor(Math.random() * 15000);
      const variance = forecastValue * 0.1; // 10% variance
      
      data.push({
        month: months[monthIndex],
        actual: null,
        forecast: forecastValue,
        lower: forecastValue - variance,
        upper: forecastValue + variance,
        isForecast: true
      });
    }
    
    setForecastData(data);
  };

  const generatePriceData = () => {
    // Generate price trend data for selected category
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    
    const data = [];
    
    // Base price depends on category
    let basePrice = 0;
    switch (selectedCategory) {
      case 'Technology':
        basePrice = 1200;
        break;
      case 'Office Supplies':
        basePrice = 85;
        break;
      case 'Marketing':
        basePrice = 250;
        break;
      default:
        basePrice = 500;
    }
    
    // Historical data (past months)
    let lastPrice = basePrice;
    for (let i = 0; i < 6; i++) {
      const monthIndex = (currentMonth - 5 + i) % 12;
      // Random price fluctuation between -3% and +3%
      const fluctuation = (Math.random() * 0.06) - 0.03;
      lastPrice = lastPrice * (1 + fluctuation);
      
      data.push({
        month: months[monthIndex],
        price: Math.round(lastPrice * 100) / 100,
        forecast: null,
        isForecast: false
      });
    }
    
    // Current month
    const currentFluctuation = (Math.random() * 0.06) - 0.03;
    lastPrice = lastPrice * (1 + currentFluctuation);
    data.push({
      month: months[currentMonth],
      price: Math.round(lastPrice * 100) / 100,
      forecast: Math.round(lastPrice * 100) / 100,
      isForecast: false
    });
    
    // Future months (forecast only)
    // Add a trend based on category
    let trend = 0;
    switch (selectedCategory) {
      case 'Technology':
        trend = -0.01; // Technology prices tend to decrease
        break;
      case 'Office Supplies':
        trend = 0.005; // Slight increase
        break;
      case 'Marketing':
        trend = 0.01; // Moderate increase
        break;
      default:
        trend = 0.005;
    }
    
    for (let i = 1; i <= 6; i++) {
      const monthIndex = (currentMonth + i) % 12;
      // Trend plus random fluctuation
      const fluctuation = (Math.random() * 0.04) - 0.02 + trend;
      lastPrice = lastPrice * (1 + fluctuation);
      
      data.push({
        month: months[monthIndex],
        price: null,
        forecast: Math.round(lastPrice * 100) / 100,
        isForecast: true
      });
    }
    
    setPriceData(data);
  };

  const generateDemandData = () => {
    // Generate demand forecast data
    const quarters = ['Q1', 'Q2', 'Q3', 'Q4', 'Q1 (Next)', 'Q2 (Next)'];
    
    const data = [];
    
    // Different demand patterns based on category
    let baseQuantity = 0;
    let seasonality = [];
    
    switch (selectedCategory) {
      case 'Technology':
        baseQuantity = 120;
        seasonality = [1.0, 0.8, 1.2, 1.5, 1.0, 0.8]; // Higher in Q4 (year-end)
        break;
      case 'Office Supplies':
        baseQuantity = 500;
        seasonality = [1.2, 1.0, 0.8, 1.0, 1.2, 1.0]; // Higher in Q1 (new year)
        break;
      case 'Marketing':
        baseQuantity = 200;
        seasonality = [0.8, 1.2, 1.0, 1.3, 0.8, 1.2]; // Higher in Q2 and Q4
        break;
      default:
        baseQuantity = 300;
        seasonality = [1.0, 1.0, 1.0, 1.0, 1.0, 1.0];
    }
    
    // Generate data for each quarter
    for (let i = 0; i < quarters.length; i++) {
      const quantity = Math.round(baseQuantity * seasonality[i] * (1 + (Math.random() * 0.2 - 0.1)));
      const isForecast = i >= 3; // Last 3 quarters are forecasts
      
      data.push({
        quarter: quarters[i],
        quantity: isForecast ? null : quantity,
        forecast: isForecast ? quantity : null,
        isForecast
      });
    }
    
    setDemandData(data);
  };

  const generateRiskData = () => {
    // Generate supply risk data for vendors
    const data = vendors.slice(0, 6).map(vendor => {
      // Calculate risk factors
      const priceVolatility = Math.random() * 50 + 10; // 10-60
      const supplyRisk = Math.random() * 50 + 10; // 10-60
      const marketShare = Math.random() * 30 + 5; // 5-35
      
      return {
        name: vendor.name,
        priceVolatility,
        supplyRisk,
        marketShare,
        category: vendor.category
      };
    });
    
    setRiskData(data);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refreshing the data
    setTimeout(() => {
      generateForecastData();
      generatePriceData();
      generateDemandData();
      generateRiskData();
      setIsRefreshing(false);
    }, 2000);
  };

  const categories = ['Technology', 'Office Supplies', 'Marketing', 'Maintenance'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Predictive Analytics</h1>
          <p className="text-gray-600 mt-2">AI-powered forecasting and predictive insights</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="input"
          >
            <option value="quarter">Next Quarter</option>
            <option value="halfyear">Next 6 Months</option>
            <option value="year">Next Year</option>
          </select>
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-secondary"
          >
            {isRefreshing ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                Refreshing...
              </div>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </>
            )}
          </button>
          <button className="btn-primary">
            <Settings className="w-4 h-4 mr-2" />
            Model Settings
          </button>
        </div>
      </motion.div>

      {/* Category Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Search className="w-5 h-5 text-gray-400 mr-2" />
            <span className="text-gray-700 font-medium">Category:</span>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className="flex items-center bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg text-gray-700 font-medium"
            >
              {selectedCategory}
              {showCategoryDropdown ? (
                <ChevronUp className="w-4 h-4 ml-2" />
              ) : (
                <ChevronDown className="w-4 h-4 ml-2" />
              )}
            </button>
            
            {showCategoryDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                <ul className="py-1">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setShowCategoryDropdown(false);
                        }}
                        className={`block px-4 py-2 text-sm w-full text-left ${
                          selectedCategory === category ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-200 text-center">
          <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Generating Predictions</h3>
          <p className="text-gray-600">Our AI models are analyzing your data to generate accurate forecasts...</p>
        </div>
      ) : (
        <>
          {/* Spending Forecast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Spending Forecast - {selectedCategory}</h2>
                <p className="text-sm text-gray-600 mt-1">Predicted spending patterns for the next 6 months</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                  <span className="text-xs text-gray-600">Actual</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
                  <span className="text-xs text-gray-600">Forecast</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-200 rounded-full mr-1"></div>
                  <span className="text-xs text-gray-600">Range</span>
                </div>
              </div>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                  <Tooltip formatter={(value) => value ? [`$${value.toLocaleString()}`, ''] : ['-', '']} />
                  <Area type="monotone" dataKey="upper" stroke="transparent" fill="#D1FAE5" fillOpacity={0.5} />
                  <Area type="monotone" dataKey="lower" stroke="transparent" fill="#FFFFFF" fillOpacity={0.5} />
                  <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="forecast" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 bg-blue-50 p-4 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Zap className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">AI Insight</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Based on historical patterns, we predict a 12% increase in {selectedCategory} spending over the next 6 months. Consider negotiating volume discounts with key suppliers.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Price Trends and Demand Forecast */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Price Trend Analysis</h2>
                  <p className="text-sm text-gray-600 mt-1">Predicted price changes for {selectedCategory}</p>
                </div>
              </div>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                    <Tooltip formatter={(value) => value ? [`$${value.toFixed(2)}`, ''] : ['-', '']} />
                    <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="forecast" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 bg-amber-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-amber-800">Price Alert</h3>
                    <div className="mt-2 text-sm text-amber-700">
                      {selectedCategory === 'Technology' ? (
                        <p>Technology prices are predicted to decrease by 5% in the next quarter. Consider delaying non-urgent purchases.</p>
                      ) : selectedCategory === 'Office Supplies' ? (
                        <p>Office supply prices are expected to increase by 3% next quarter. Consider stocking up now.</p>
                      ) : (
                        <p>Prices in this category are expected to increase by 6% over the next 6 months. Consider locking in current rates with long-term contracts.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Demand Forecast</h2>
                  <p className="text-sm text-gray-600 mt-1">Predicted demand for {selectedCategory}</p>
                </div>
              </div>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demandData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="quarter" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => value ? [`${value} units`, ''] : ['-', '']} />
                    <Bar dataKey="quantity" fill="#3B82F6" name="Actual" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="forecast" fill="#10B981" name="Forecast" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 bg-green-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Zap className="h-5 w-5 text-green-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">Demand Insight</h3>
                    <div className="mt-2 text-sm text-green-700">
                      {selectedCategory === 'Technology' ? (
                        <p>Technology demand is expected to peak in Q4. Consider negotiating volume discounts now for year-end purchases.</p>
                      ) : selectedCategory === 'Office Supplies' ? (
                        <p>Office supply demand shows strong seasonality with peaks in Q1. Plan inventory accordingly to avoid stockouts.</p>
                      ) : (
                        <p>Demand for this category is expected to increase by 15% in the next two quarters. Ensure supplier capacity can meet requirements.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Supply Risk Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Supply Risk Analysis</h2>
                <p className="text-sm text-gray-600 mt-1">Vendor risk assessment for {selectedCategory}</p>
              </div>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid />
                  <XAxis 
                    type="number" 
                    dataKey="priceVolatility" 
                    name="Price Volatility" 
                    unit="%" 
                    axisLine={false} 
                    tickLine={false}
                  />
                  <YAxis 
                    type="number" 
                    dataKey="supplyRisk" 
                    name="Supply Risk" 
                    unit="%" 
                    axisLine={false} 
                    tickLine={false}
                  />
                  <ZAxis 
                    type="number" 
                    dataKey="marketShare" 
                    range={[60, 400]} 
                    name="Market Share" 
                    unit="%" 
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [
                      `${value}${name.includes('Market') ? '%' : name.includes('Price') || name.includes('Supply') ? '%' : ''}`,
                      name
                    ]}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white p-3 border border-gray-200 rounded-md shadow-md">
                            <p className="font-medium text-gray-900">{payload[0].payload.name}</p>
                            <p className="text-sm text-gray-600">Price Volatility: {payload[0].value}%</p>
                            <p className="text-sm text-gray-600">Supply Risk: {payload[1].value}%</p>
                            <p className="text-sm text-gray-600">Market Share: {payload[2].value}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Scatter 
                    name="Vendors" 
                    data={riskData.filter(d => d.category === selectedCategory || !selectedCategory)} 
                    fill="#3B82F6" 
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Zap className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">Risk Mitigation Strategy</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>Consider diversifying your vendor base for {selectedCategory} to reduce dependency on high-risk suppliers.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-amber-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-amber-800">High Risk Vendors</h3>
                    <div className="mt-2 text-sm text-amber-700">
                      <p>
                        {riskData
                          .filter(d => d.category === selectedCategory && d.supplyRisk > 40)
                          .map(d => d.name)
                          .join(', ') || 'No high-risk vendors identified'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center text-sm text-gray-600">
                <DollarSign className="w-4 h-4 mr-1 text-gray-400" />
                <span>Bubble size represents vendor's market share in the category</span>
              </div>
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">AI-Powered Recommendations</h2>
            
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <DollarSign className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-base font-medium text-green-800">Cost Optimization</h3>
                    <div className="mt-2 text-sm text-green-700">
                      {selectedCategory === 'Technology' ? (
                        <p>Technology prices are predicted to drop by 5% next quarter. Delay non-critical purchases to capture savings of approximately $11,700.</p>
                      ) : selectedCategory === 'Office Supplies' ? (
                        <p>Consolidate office supply orders to meet minimum order quantities and reduce shipping costs. Potential savings: $3,500 annually.</p>
                      ) : (
                        <p>Consider bulk purchasing before the predicted 6% price increase. Potential savings: $4,680 over the next 6 months.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-base font-medium text-blue-800">Demand Planning</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      {selectedCategory === 'Technology' ? (
                        <p>Prepare for 25% higher technology demand in Q4. Pre-order critical components to avoid supply chain delays during peak season.</p>
                      ) : selectedCategory === 'Office Supplies' ? (
                        <p>Office supply demand peaks in Q1. Increase inventory levels by 20% in December to prepare for January demand surge.</p>
                      ) : (
                        <p>Demand for {selectedCategory} is expected to grow steadily. Establish long-term contracts now to secure capacity and pricing.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Users className="h-5 w-5 text-purple-500" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-base font-medium text-purple-800">Vendor Strategy</h3>
                    <div className="mt-2 text-sm text-purple-700">
                      {selectedCategory === 'Technology' ? (
                        <p>Diversify your technology vendor base. Current concentration risk is 68% with a single vendor. Target: maximum 40% spend with any single vendor.</p>
                      ) : selectedCategory === 'Office Supplies' ? (
                        <p>Office Plus shows consistent performance. Consider upgrading to preferred vendor status to unlock additional 3% discount.</p>
                      ) : (
                        <p>Implement vendor performance scorecards for {selectedCategory} suppliers to drive continuous improvement in delivery and quality.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
              <div className="flex items-center text-sm text-gray-600">
                <Zap className="w-4 h-4 mr-1 text-amber-500" />
                <span>Recommendations updated daily based on latest market data</span>
              </div>
              <button className="btn-primary text-sm">
                <ArrowRight className="w-4 h-4 mr-1" />
                Apply Recommendations
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

export default PredictiveAnalytics;