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
  AreaChart,
  Area
} from 'recharts';
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  LineChart as LineChartIcon, 
  Save, 
  Share2, 
  Plus, 
  Settings, 
  Sliders, 
  Search,
  MessageSquare,
  Send,
  Zap,
  X,
  Download,
  ChevronDown,
  ChevronUp,
  Edit,
  Trash2,
  Copy,
  TrendingUp
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';

function SelfServiceBI() {
  const { vendors, purchaseOrders, invoices, getDashboardStats } = useProcurementStore();
  const [dashboards, setDashboards] = useState([]);
  const [activeDashboard, setActiveDashboard] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showQueryModal, setShowQueryModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [queryResult, setQueryResult] = useState(null);
  const [isProcessingQuery, setIsProcessingQuery] = useState(false);
  const [showWidgetPanel, setShowWidgetPanel] = useState(false);
  const [availableWidgets, setAvailableWidgets] = useState([]);
  const [newDashboardName, setNewDashboardName] = useState('');

  // Get stats from the store
  const stats = getDashboardStats();

  useEffect(() => {
    // Simulate loading dashboards
    setTimeout(() => {
      const defaultDashboards = [
        {
          id: 'dash-1',
          name: 'Procurement Overview',
          description: 'High-level procurement metrics and KPIs',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-02-20T14:45:00Z',
          widgets: [
            {
              id: 'widget-1',
              type: 'bar',
              title: 'Monthly Spend',
              description: 'Spending by month',
              size: 'large',
              dataSource: 'spend_by_month',
              config: {
                xAxis: 'month',
                yAxis: 'amount',
                colors: ['#3B82F6', '#E5E7EB']
              }
            },
            {
              id: 'widget-2',
              type: 'pie',
              title: 'Spend by Category',
              description: 'Spending distribution by category',
              size: 'medium',
              dataSource: 'spend_by_category',
              config: {
                dataKey: 'value',
                nameKey: 'name',
                colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
              }
            },
            {
              id: 'widget-3',
              type: 'line',
              title: 'Savings Trend',
              description: 'Cost savings over time',
              size: 'medium',
              dataSource: 'savings_trend',
              config: {
                xAxis: 'month',
                yAxis: 'savings',
                color: '#10B981'
              }
            },
            {
              id: 'widget-4',
              type: 'kpi',
              title: 'Key Metrics',
              description: 'Important procurement KPIs',
              size: 'small',
              dataSource: 'procurement_kpis',
              config: {
                metrics: ['totalSpend', 'activeVendors', 'pendingApprovals']
              }
            }
          ]
        },
        {
          id: 'dash-2',
          name: 'Vendor Performance',
          description: 'Detailed vendor performance metrics',
          createdAt: '2024-01-20T09:15:00Z',
          updatedAt: '2024-02-18T11:30:00Z',
          widgets: [
            {
              id: 'widget-5',
              type: 'bar',
              title: 'On-Time Delivery by Vendor',
              description: 'Delivery performance comparison',
              size: 'large',
              dataSource: 'vendor_delivery',
              config: {
                xAxis: 'vendor',
                yAxis: 'onTime',
                colors: ['#3B82F6']
              }
            },
            {
              id: 'widget-6',
              type: 'line',
              title: 'Quality Rating Trend',
              description: 'Vendor quality over time',
              size: 'medium',
              dataSource: 'quality_trend',
              config: {
                xAxis: 'month',
                yAxis: 'rating',
                color: '#10B981'
              }
            }
          ]
        }
      ];
      
      setDashboards(defaultDashboards);
      setActiveDashboard(defaultDashboards[0]);
      
      // Set available widgets
      setAvailableWidgets([
        {
          id: 'widget-template-1',
          type: 'bar',
          title: 'Spending by Month',
          description: 'Monthly spending analysis',
          thumbnail: 'bar-chart.png',
          dataSource: 'spend_by_month'
        },
        {
          id: 'widget-template-2',
          type: 'pie',
          title: 'Category Distribution',
          description: 'Spending by category',
          thumbnail: 'pie-chart.png',
          dataSource: 'spend_by_category'
        },
        {
          id: 'widget-template-3',
          type: 'line',
          title: 'Trend Analysis',
          description: 'Spending trends over time',
          thumbnail: 'line-chart.png',
          dataSource: 'spend_trend'
        },
        {
          id: 'widget-template-4',
          type: 'area',
          title: 'Cumulative Spend',
          description: 'Cumulative spending over time',
          thumbnail: 'area-chart.png',
          dataSource: 'cumulative_spend'
        },
        {
          id: 'widget-template-5',
          type: 'kpi',
          title: 'Key Metrics',
          description: 'Important KPIs at a glance',
          thumbnail: 'kpi-cards.png',
          dataSource: 'procurement_kpis'
        }
      ]);
      
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleNaturalLanguageQuery = () => {
    if (!query.trim()) return;
    
    setIsProcessingQuery(true);
    
    // Simulate processing the query
    setTimeout(() => {
      // Generate mock result based on query
      let result = null;
      
      if (query.toLowerCase().includes('spend') && query.toLowerCase().includes('category')) {
        result = {
          type: 'pie',
          title: 'Spending by Category',
          data: [
            { name: 'Technology', value: 45, amount: 234000, color: '#3B82F6' },
            { name: 'Office Supplies', value: 25, amount: 130000, color: '#10B981' },
            { name: 'Marketing', value: 15, amount: 78000, color: '#F59E0B' },
            { name: 'Maintenance', value: 15, amount: 78000, color: '#EF4444' },
          ]
        };
      } else if (query.toLowerCase().includes('vendor') && query.toLowerCase().includes('performance')) {
        result = {
          type: 'bar',
          title: 'Vendor Performance',
          data: vendors.slice(0, 5).map(vendor => ({
            name: vendor.name,
            onTime: vendor.performance.onTimeDelivery,
            quality: vendor.performance.qualityRating * 20 // Convert to 0-100 scale
          }))
        };
      } else if (query.toLowerCase().includes('monthly') && query.toLowerCase().includes('spend')) {
        result = {
          type: 'line',
          title: 'Monthly Spending',
          data: [
            { month: 'Jan', amount: 45000 },
            { month: 'Feb', amount: 52000 },
            { month: 'Mar', amount: 48000 },
            { month: 'Apr', amount: 61000 },
            { month: 'May', amount: 55000 },
            { month: 'Jun', amount: 67000 },
          ]
        };
      } else if (query.toLowerCase().includes('saving')) {
        result = {
          type: 'area',
          title: 'Cost Savings Trend',
          data: [
            { month: 'Jan', savings: 5000 },
            { month: 'Feb', savings: 7200 },
            { month: 'Mar', savings: 6800 },
            { month: 'Apr', savings: 8900 },
            { month: 'May', savings: 9500 },
            { month: 'Jun', savings: 11200 },
          ]
        };
      } else {
        // Default result for other queries
        result = {
          type: 'text',
          title: 'Query Result',
          message: "I couldn't generate a specific visualization for this query. Try asking about spending by category, vendor performance, monthly spend, or savings trends."
        };
      }
      
      setQueryResult(result);
      setIsProcessingQuery(false);
    }, 2000);
  };

  const handleCreateDashboard = () => {
    if (!newDashboardName.trim()) return;
    
    const newDashboard = {
      id: `dash-${Date.now()}`,
      name: newDashboardName,
      description: 'Custom dashboard',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      widgets: []
    };
    
    setDashboards([...dashboards, newDashboard]);
    setActiveDashboard(newDashboard);
    setNewDashboardName('');
    setShowCreateModal(false);
  };

  const handleAddWidget = (widgetTemplate) => {
    if (!activeDashboard) return;
    
    const newWidget = {
      id: `widget-${Date.now()}`,
      type: widgetTemplate.type,
      title: widgetTemplate.title,
      description: widgetTemplate.description,
      size: 'medium',
      dataSource: widgetTemplate.dataSource,
      config: {
        // Default config based on type
        ...(widgetTemplate.type === 'bar' && {
          xAxis: 'month',
          yAxis: 'amount',
          colors: ['#3B82F6']
        }),
        ...(widgetTemplate.type === 'pie' && {
          dataKey: 'value',
          nameKey: 'name',
          colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
        }),
        ...(widgetTemplate.type === 'line' && {
          xAxis: 'month',
          yAxis: 'amount',
          color: '#10B981'
        }),
        ...(widgetTemplate.type === 'area' && {
          xAxis: 'month',
          yAxis: 'amount',
          color: '#8B5CF6'
        })
      }
    };
    
    const updatedDashboard = {
      ...activeDashboard,
      widgets: [...activeDashboard.widgets, newWidget],
      updatedAt: new Date().toISOString()
    };
    
    setDashboards(dashboards.map(d => 
      d.id === activeDashboard.id ? updatedDashboard : d
    ));
    
    setActiveDashboard(updatedDashboard);
    setShowWidgetPanel(false);
  };

  const handleAddQueryResultWidget = () => {
    if (!activeDashboard || !queryResult) return;
    
    const newWidget = {
      id: `widget-${Date.now()}`,
      type: queryResult.type,
      title: queryResult.title,
      description: 'Generated from natural language query',
      size: 'medium',
      dataSource: 'query_result',
      data: queryResult.data,
      config: {
        // Config based on result type
        ...(queryResult.type === 'bar' && {
          xAxis: 'name',
          yAxis: queryResult.data[0] && Object.keys(queryResult.data[0]).find(key => key !== 'name'),
          colors: ['#3B82F6']
        }),
        ...(queryResult.type === 'pie' && {
          dataKey: 'value',
          nameKey: 'name',
          colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
        }),
        ...(queryResult.type === 'line' && {
          xAxis: 'month',
          yAxis: Object.keys(queryResult.data[0]).find(key => key !== 'month'),
          color: '#10B981'
        }),
        ...(queryResult.type === 'area' && {
          xAxis: 'month',
          yAxis: Object.keys(queryResult.data[0]).find(key => key !== 'month'),
          color: '#8B5CF6'
        })
      }
    };
    
    const updatedDashboard = {
      ...activeDashboard,
      widgets: [...activeDashboard.widgets, newWidget],
      updatedAt: new Date().toISOString()
    };
    
    setDashboards(dashboards.map(d => 
      d.id === activeDashboard.id ? updatedDashboard : d
    ));
    
    setActiveDashboard(updatedDashboard);
    setShowQueryModal(false);
    setQueryResult(null);
    setQuery('');
  };

  const handleRemoveWidget = (widgetId) => {
    if (!activeDashboard) return;
    
    const updatedDashboard = {
      ...activeDashboard,
      widgets: activeDashboard.widgets.filter(w => w.id !== widgetId),
      updatedAt: new Date().toISOString()
    };
    
    setDashboards(dashboards.map(d => 
      d.id === activeDashboard.id ? updatedDashboard : d
    ));
    
    setActiveDashboard(updatedDashboard);
  };

  const renderWidget = (widget) => {
    // Get data for the widget based on its dataSource
    let data = [];
    
    switch (widget.dataSource) {
      case 'spend_by_month':
        data = [
          { month: 'Jan', amount: 45000, budget: 50000 },
          { month: 'Feb', amount: 52000, budget: 50000 },
          { month: 'Mar', amount: 48000, budget: 50000 },
          { month: 'Apr', amount: 61000, budget: 55000 },
          { month: 'May', amount: 55000, budget: 55000 },
          { month: 'Jun', amount: 67000, budget: 60000 },
        ];
        break;
      case 'spend_by_category':
        data = [
          { name: 'Technology', value: 45, amount: 234000, color: '#3B82F6' },
          { name: 'Office Supplies', value: 25, amount: 130000, color: '#10B981' },
          { name: 'Marketing', value: 15, amount: 78000, color: '#F59E0B' },
          { name: 'Maintenance', value: 15, amount: 78000, color: '#EF4444' },
        ];
        break;
      case 'savings_trend':
        data = [
          { month: 'Jan', savings: 5000 },
          { month: 'Feb', savings: 7200 },
          { month: 'Mar', savings: 6800 },
          { month: 'Apr', savings: 8900 },
          { month: 'May', savings: 9500 },
          { month: 'Jun', savings: 11200 },
        ];
        break;
      case 'vendor_delivery':
        data = vendors.slice(0, 5).map(vendor => ({
          vendor: vendor.name,
          onTime: vendor.performance.onTimeDelivery
        }));
        break;
      case 'quality_trend':
        data = [
          { month: 'Jan', rating: 4.2 },
          { month: 'Feb', rating: 4.3 },
          { month: 'Mar', rating: 4.4 },
          { month: 'Apr', rating: 4.5 },
          { month: 'May', rating: 4.6 },
          { month: 'Jun', rating: 4.7 },
        ];
        break;
      case 'query_result':
        data = widget.data || [];
        break;
      default:
        data = [];
    }
    
    // Determine widget size class
    const sizeClass = widget.size === 'large' ? 'col-span-2' : 'col-span-1';
    
    return (
      <div key={widget.id} className={`${sizeClass} bg-white p-4 rounded-lg shadow-sm border border-gray-200`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-medium text-gray-900">{widget.title}</h3>
            <p className="text-xs text-gray-500">{widget.description}</p>
          </div>
          <div className="flex space-x-1">
            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
              <Edit className="w-4 h-4" />
            </button>
            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
              <Copy className="w-4 h-4" />
            </button>
            <button 
              onClick={() => handleRemoveWidget(widget.id)}
              className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="h-64">
          {widget.type === 'bar' && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey={widget.config.xAxis} axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Bar dataKey={widget.config.yAxis} fill={widget.config.colors[0]} radius={[4, 4, 0, 0]} />
                {widget.config.yAxis2 && <Bar dataKey={widget.config.yAxis2} fill={widget.config.colors[1]} radius={[4, 4, 0, 0]} />}
              </BarChart>
            </ResponsiveContainer>
          )}
          
          {widget.type === 'pie' && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey={widget.config.dataKey}
                  nameKey={widget.config.nameKey}
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || widget.config.colors[index % widget.config.colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name, props) => {
                  if (props.payload.amount) {
                    return [`$${props.payload.amount.toLocaleString()}`, name];
                  }
                  return [`${value}%`, name];
                }} />
              </PieChart>
            </ResponsiveContainer>
          )}
          
          {widget.type === 'line' && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey={widget.config.xAxis} axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Line 
                  type="monotone" 
                  dataKey={widget.config.yAxis} 
                  stroke={widget.config.color} 
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
          
          {widget.type === 'area' && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey={widget.config.xAxis} axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Area 
                  type="monotone" 
                  dataKey={widget.config.yAxis || Object.keys(data[0]).find(key => key !== widget.config.xAxis)} 
                  stroke={widget.config.color} 
                  fill={widget.config.color}
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
          
          {widget.type === 'kpi' && (
            <div className="h-full flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 w-full">
                <div className="text-center">
                  <p className="text-sm text-gray-500">Total Spend</p>
                  <p className="text-xl font-bold text-gray-900">${stats.totalSpend.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Active Vendors</p>
                  <p className="text-xl font-bold text-gray-900">{stats.activeVendors}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Pending Approvals</p>
                  <p className="text-xl font-bold text-gray-900">{stats.pendingApprovals}</p>
                </div>
              </div>
            </div>
          )}
          
          {widget.type === 'text' && (
            <div className="h-full flex items-center justify-center p-4">
              <p className="text-gray-600 text-center">{widget.message}</p>
            </div>
          )}
        </div>
      </div>
    );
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
          <h1 className="text-3xl font-bold text-gray-900">Self-Service BI</h1>
          <p className="text-gray-600 mt-2">Create custom dashboards and visualizations</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button 
            onClick={() => setShowQueryModal(true)}
            className="btn-secondary"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Natural Language Query
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Dashboard
          </button>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-200 text-center">
          <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Loading Dashboards</h3>
          <p className="text-gray-600">Please wait while we load your custom dashboards...</p>
        </div>
      ) : (
        <>
          {/* Dashboard Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <select
                  value={activeDashboard?.id || ''}
                  onChange={(e) => {
                    const selected = dashboards.find(d => d.id === e.target.value);
                    if (selected) setActiveDashboard(selected);
                  }}
                  className="input w-full"
                >
                  {dashboards.map(dashboard => (
                    <option key={dashboard.id} value={dashboard.id}>
                      {dashboard.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowWidgetPanel(!showWidgetPanel)}
                  className="btn-secondary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Widget
                </button>
                <button className="btn-secondary">
                  <Settings className="w-4 h-4 mr-2" />
                  Edit
                </button>
                <button className="btn-secondary">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </button>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Content */}
          {activeDashboard && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">{activeDashboard.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{activeDashboard.description}</p>
                </div>
                
                {activeDashboard.widgets.length === 0 ? (
                  <div className="py-12 text-center">
                    <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No widgets yet</h3>
                    <p className="text-gray-600 mb-4">Add widgets to start building your dashboard</p>
                    <button 
                      onClick={() => setShowWidgetPanel(true)}
                      className="btn-primary"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Widget
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeDashboard.widgets.map(widget => renderWidget(widget))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </>
      )}

      {/* Create Dashboard Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Dashboard</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="dashboardName" className="block text-sm font-medium text-gray-700 mb-1">
                    Dashboard Name
                  </label>
                  <input
                    type="text"
                    id="dashboardName"
                    value={newDashboardName}
                    onChange={(e) => setNewDashboardName(e.target.value)}
                    className="input w-full"
                    placeholder="Enter dashboard name"
                  />
                </div>
                
                <div>
                  <label htmlFor="dashboardDescription" className="block text-sm font-medium text-gray-700 mb-1">
                    Description (Optional)
                  </label>
                  <textarea
                    id="dashboardDescription"
                    className="input w-full"
                    rows="3"
                    placeholder="Enter dashboard description"
                  ></textarea>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Zap className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Start with a Template</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>You can start with a blank dashboard or choose from our templates.</p>
                      </div>
                      <div className="mt-3">
                        <select className="input w-full text-sm">
                          <option value="">Blank Dashboard</option>
                          <option value="procurement_overview">Procurement Overview</option>
                          <option value="vendor_performance">Vendor Performance</option>
                          <option value="spend_analysis">Spend Analysis</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateDashboard}
                  disabled={!newDashboardName.trim()}
                  className={`btn-primary ${!newDashboardName.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Create Dashboard
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Natural Language Query Modal */}
      {showQueryModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Natural Language Query</h2>
                <button
                  onClick={() => {
                    setShowQueryModal(false);
                    setQueryResult(null);
                    setQuery('');
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  Ask questions about your procurement data in plain English. For example:
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <button 
                    onClick={() => setQuery('Show me spending by category')}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                  >
                    Show me spending by category
                  </button>
                  <button 
                    onClick={() => setQuery('Which vendors have the best performance?')}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                  >
                    Which vendors have the best performance?
                  </button>
                  <button 
                    onClick={() => setQuery('What is our monthly spend trend?')}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                  >
                    What is our monthly spend trend?
                  </button>
                  <button 
                    onClick={() => setQuery('Show me our cost savings over time')}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                  >
                    Show me our cost savings over time
                  </button>
                </div>
                
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask a question about your procurement data..."
                    className="input flex-1"
                  />
                  <button
                    onClick={handleNaturalLanguageQuery}
                    disabled={!query.trim() || isProcessingQuery}
                    className={`btn-primary ${!query.trim() || isProcessingQuery ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isProcessingQuery ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Ask
                      </>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Query Result */}
              {queryResult && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">{queryResult.title}</h3>
                    <button
                      onClick={handleAddQueryResultWidget}
                      className="btn-primary text-sm"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add to Dashboard
                    </button>
                  </div>
                  
                  <div className="h-64">
                    {queryResult.type === 'pie' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={queryResult.data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                            nameKey="name"
                            label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                            labelLine={false}
                          >
                            {queryResult.data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value, name, props) => {
                            if (props.payload.amount) {
                              return [`$${props.payload.amount.toLocaleString()}`, name];
                            }
                            return [`${value}%`, name];
                          }} />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                    
                    {queryResult.type === 'bar' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={queryResult.data}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Bar dataKey="onTime" name="On-Time %" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="quality" name="Quality" fill="#10B981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                    
                    {queryResult.type === 'line' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={queryResult.data}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                          <Line 
                            type="monotone" 
                            dataKey="amount" 
                            stroke="#3B82F6" 
                            strokeWidth={2}
                            dot={{ r: 3 }}
                            activeDot={{ r: 5 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                    
                    {queryResult.type === 'area' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={queryResult.data}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                          <Area 
                            type="monotone" 
                            dataKey="savings" 
                            stroke="#10B981" 
                            fill="#D1FAE5"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                    
                    {queryResult.type === 'text' && (
                      <div className="h-full flex items-center justify-center">
                        <p className="text-gray-600">{queryResult.message}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Add Widget Panel */}
      {showWidgetPanel && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Add Widget</h2>
                <button
                  onClick={() => setShowWidgetPanel(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search widgets..."
                    className="input pl-10"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {availableWidgets.map((widget) => (
                  <div 
                    key={widget.id}
                    className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer"
                    onClick={() => handleAddWidget(widget)}
                  >
                    <div className="flex items-center justify-center mb-3">
                      {widget.type === 'bar' && <BarChart3 className="w-8 h-8 text-primary-600" />}
                      {widget.type === 'pie' && <PieChartIcon className="w-8 h-8 text-primary-600" />}
                      {widget.type === 'line' && <LineChartIcon className="w-8 h-8 text-primary-600" />}
                      {widget.type === 'area' && <TrendingUp className="w-8 h-8 text-primary-600" />}
                      {widget.type === 'kpi' && <Sliders className="w-8 h-8 text-primary-600" />}
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 text-center">{widget.title}</h3>
                    <p className="text-xs text-gray-500 text-center mt-1">{widget.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
                <button
                  onClick={() => setShowWidgetPanel(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default SelfServiceBI;