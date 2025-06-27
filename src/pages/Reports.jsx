import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Download, 
  Calendar,
  Filter,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  FileText,
  CheckCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

function Reports() {
  const [dateRange, setDateRange] = useState('last30days');
  const [reportType, setReportType] = useState('spending');
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Mock data for charts
  const spendingData = [
    { month: 'Jan', amount: 45000, budget: 50000 },
    { month: 'Feb', amount: 52000, budget: 50000 },
    { month: 'Mar', amount: 48000, budget: 50000 },
    { month: 'Apr', amount: 61000, budget: 55000 },
    { month: 'May', amount: 55000, budget: 55000 },
    { month: 'Jun', amount: 67000, budget: 60000 },
  ];

  const categoryData = [
    { name: 'Technology', value: 45, amount: 234000, color: '#3B82F6' },
    { name: 'Office Supplies', value: 25, amount: 130000, color: '#10B981' },
    { name: 'Marketing', value: 15, amount: 78000, color: '#F59E0B' },
    { name: 'Maintenance', value: 15, amount: 78000, color: '#EF4444' },
  ];

  const vendorPerformanceData = [
    { vendor: 'TechSupply Inc.', onTime: 95, quality: 4.8, orders: 25 },
    { vendor: 'Global Electronics', onTime: 88, quality: 4.5, orders: 18 },
    { vendor: 'Office Plus', onTime: 98, quality: 4.9, orders: 32 },
    { vendor: 'Industrial Supply Co.', onTime: 75, quality: 3.9, orders: 12 },
  ];

  const savingsData = [
    { month: 'Jan', savings: 5000, target: 4000 },
    { month: 'Feb', savings: 7200, target: 4500 },
    { month: 'Mar', savings: 6800, target: 4500 },
    { month: 'Apr', savings: 8900, target: 5000 },
    { month: 'May', savings: 9500, target: 5000 },
    { month: 'Jun', savings: 11200, target: 5500 },
  ];

  const kpiCards = [
    {
      title: 'Total Spend',
      value: '$623,000',
      change: '+12.5%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-blue-500'
    },
    {
      title: 'Cost Savings',
      value: '$48,600',
      change: '+18.2%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      title: 'Active Vendors',
      value: '24',
      change: '+3.8%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Avg. Processing Time',
      value: '3.2 days',
      change: '-15.3%',
      changeType: 'decrease',
      icon: Package,
      color: 'bg-orange-500'
    }
  ];

  // Export functionality
  const handleExport = async (format = 'pdf') => {
    setIsExporting(true);
    setExportSuccess(false);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create mock data for export
      const reportData = {
        title: `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`,
        dateRange: dateRange,
        generatedAt: new Date().toISOString(),
        data: {
          spending: spendingData,
          categories: categoryData,
          vendors: vendorPerformanceData,
          savings: savingsData,
          kpis: kpiCards.map(kpi => ({
            metric: kpi.title,
            value: kpi.value,
            change: kpi.change
          }))
        }
      };
      
      if (format === 'pdf') {
        // Simulate PDF generation
        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `procurement-report-${reportType}-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else if (format === 'excel') {
        // Simulate Excel export
        const csvContent = generateCSV(reportData);
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `procurement-report-${reportType}-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const generateCSV = (data) => {
    let csv = `${data.title}\nGenerated: ${new Date(data.generatedAt).toLocaleString()}\nDate Range: ${data.dateRange}\n\n`;
    
    // Add KPIs
    csv += "Key Performance Indicators\n";
    csv += "Metric,Value,Change\n";
    data.data.kpis.forEach(kpi => {
      csv += `"${kpi.metric}","${kpi.value}","${kpi.change}"\n`;
    });
    
    csv += "\nSpending Data\n";
    csv += "Month,Amount,Budget\n";
    data.data.spending.forEach(item => {
      csv += `${item.month},${item.amount},${item.budget}\n`;
    });
    
    csv += "\nVendor Performance\n";
    csv += "Vendor,On-Time Delivery %,Quality Rating,Orders\n";
    data.data.vendors.forEach(vendor => {
      csv += `"${vendor.vendor}",${vendor.onTime},${vendor.quality},${vendor.orders}\n`;
    });
    
    return csv;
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
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-2">Comprehensive insights into procurement performance and spending</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <div className="relative">
            <button 
              onClick={() => handleExport('excel')}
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
                  Export CSV
                </>
              )}
            </button>
          </div>
          <div className="relative">
            <button 
              onClick={() => handleExport('pdf')}
              disabled={isExporting}
              className="btn-primary"
            >
              {isExporting ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Exporting...
                </div>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Export Report
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Export Success Message */}
      {exportSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg"
        >
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            Report exported successfully! Check your downloads folder.
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex gap-4">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="input"
            >
              <option value="spending">Spending Analysis</option>
              <option value="vendor">Vendor Performance</option>
              <option value="savings">Cost Savings</option>
              <option value="compliance">Compliance</option>
            </select>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="input"
            >
              <option value="last30days">Last 30 Days</option>
              <option value="last90days">Last 90 Days</option>
              <option value="last6months">Last 6 Months</option>
              <option value="lastyear">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          <div className="flex gap-4 ml-auto">
            <button className="btn-secondary">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </button>
            <button className="btn-secondary">
              <Filter className="w-4 h-4 mr-2" />
              Advanced Filters
            </button>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {kpiCards.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
            className="card"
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
                    kpi.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {kpi.change}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending vs Budget */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending vs Budget</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={spendingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              <Bar dataKey="amount" fill="#3B82F6" name="Actual Spend" />
              <Bar dataKey="budget" fill="#E5E7EB" name="Budget" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
            </PieChart>
          </ResponsiveContainer>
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

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Savings Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Savings Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={savingsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              <Line 
                type="monotone" 
                dataKey="savings" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ r: 5 }}
                name="Actual Savings"
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#F59E0B" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Target"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Vendor Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Vendor Performance</h3>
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
      </div>
    </div>
  );
}

export default Reports;