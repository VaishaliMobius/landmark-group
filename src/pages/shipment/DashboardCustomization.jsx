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
  BarChart2, 
  PieChart as PieChartIcon, 
  LineChart as LineChartIcon, 
  Save, 
  Plus, 
  X, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Loader2,
  Settings,
  Layout,
  Sliders,
  Move,
  Maximize2,
  Minimize2,
  Copy,
  Eye,
  Download,
  RefreshCw,
  Filter,
  Search,
  Share2,
  Grid,
  Columns,
  Rows,
  Zap,
  Package,
  Users,
  DollarSign,
  Clock,
  AlertTriangle,
  Globe,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useShipmentStore from '../../stores/shipmentStore';

function DashboardCustomization() {
  const navigate = useNavigate();
  const { 
    getShipmentAnalytics, 
    getShipmentPerformanceData,
    getExceptionHeatmapData,
    getPredictiveAnalyticsData
  } = useShipmentStore();
  
  const [isEditing, setIsEditing] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false);
  const [showEditWidgetModal, setShowEditWidgetModal] = useState(false);
  const [showCreateDashboardModal, setShowCreateDashboardModal] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState(null);
  const [selectedDashboard, setSelectedDashboard] = useState('dashboard-1');
  const [newDashboardName, setNewDashboardName] = useState('');
  const [layout, setLayout] = useState('grid');
  
  // Mock dashboards data
  const [dashboards, setDashboards] = useState([
    {
      id: 'dashboard-1',
      name: 'Shipment Overview',
      description: 'High-level overview of shipment performance and metrics',
      isDefault: true,
      widgets: [
        {
          id: 'widget-1',
          type: 'kpi',
          title: 'Shipment Metrics',
          size: 'medium',
          position: 1,
          dataSource: 'shipment_metrics',
          config: {
            metrics: ['totalShipments', 'onTimeDelivery', 'exceptions', 'totalValue']
          }
        },
        {
          id: 'widget-2',
          type: 'bar',
          title: 'On-Time Delivery Performance',
          size: 'large',
          position: 2,
          dataSource: 'delivery_performance',
          config: {
            xAxis: 'month',
            yAxis: 'onTimePercentage',
            colors: ['#3B82F6']
          }
        },
        {
          id: 'widget-3',
          type: 'pie',
          title: 'Shipment Status Distribution',
          size: 'medium',
          position: 3,
          dataSource: 'status_distribution',
          config: {
            dataKey: 'value',
            nameKey: 'name',
            colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
          }
        },
        {
          id: 'widget-4',
          type: 'line',
          title: 'Exception Trend',
          size: 'medium',
          position: 4,
          dataSource: 'exception_trend',
          config: {
            xAxis: 'month',
            yAxis: 'count',
            colors: ['#EF4444']
          }
        }
      ]
    },
    {
      id: 'dashboard-2',
      name: 'Supplier Performance',
      description: 'Detailed analysis of supplier performance metrics',
      isDefault: false,
      widgets: [
        {
          id: 'widget-5',
          type: 'bar',
          title: 'Supplier On-Time Delivery',
          size: 'large',
          position: 1,
          dataSource: 'supplier_delivery',
          config: {
            xAxis: 'supplier',
            yAxis: 'onTime',
            colors: ['#3B82F6']
          }
        },
        {
          id: 'widget-6',
          type: 'radar',
          title: 'Supplier Scorecard',
          size: 'medium',
          position: 2,
          dataSource: 'supplier_scorecard',
          config: {
            dataKey: 'value',
            nameKey: 'metric',
            colors: ['#3B82F6', '#10B981', '#F59E0B']
          }
        },
        {
          id: 'widget-7',
          type: 'line',
          title: 'Quality Rating Trend',
          size: 'medium',
          position: 3,
          dataSource: 'quality_trend',
          config: {
            xAxis: 'month',
            yAxis: 'rating',
            colors: ['#10B981']
          }
        }
      ]
    },
    {
      id: 'dashboard-3',
      name: 'Compliance Dashboard',
      description: 'Compliance metrics and customs performance',
      isDefault: false,
      widgets: [
        {
          id: 'widget-8',
          type: 'kpi',
          title: 'Compliance Metrics',
          size: 'medium',
          position: 1,
          dataSource: 'compliance_metrics',
          config: {
            metrics: ['complianceRate', 'avgClearanceTime', 'documentsAccuracy', 'dutyPayments']
          }
        },
        {
          id: 'widget-9',
          type: 'bar',
          title: 'Customs Clearance Time by Country',
          size: 'large',
          position: 2,
          dataSource: 'clearance_time',
          config: {
            xAxis: 'country',
            yAxis: 'days',
            colors: ['#8B5CF6']
          }
        },
        {
          id: 'widget-10',
          type: 'pie',
          title: 'Document Compliance Status',
          size: 'medium',
          position: 3,
          dataSource: 'document_compliance',
          config: {
            dataKey: 'value',
            nameKey: 'status',
            colors: ['#10B981', '#F59E0B', '#EF4444']
          }
        }
      ]
    }
  ]);
  
  // Available widgets for adding
  const availableWidgets = [
    {
      id: 'available-1',
      type: 'kpi',
      title: 'Shipment Metrics',
      description: 'Key shipment performance indicators',
      dataSource: 'shipment_metrics',
      icon: Package
    },
    {
      id: 'available-2',
      type: 'bar',
      title: 'On-Time Delivery Performance',
      description: 'Monthly on-time delivery performance',
      dataSource: 'delivery_performance',
      icon: BarChart2
    },
    {
      id: 'available-3',
      type: 'pie',
      title: 'Shipment Status Distribution',
      description: 'Distribution of shipments by status',
      dataSource: 'status_distribution',
      icon: PieChartIcon
    },
    {
      id: 'available-4',
      type: 'line',
      title: 'Exception Trend',
      description: 'Monthly trend of shipment exceptions',
      dataSource: 'exception_trend',
      icon: LineChartIcon
    },
    {
      id: 'available-5',
      type: 'bar',
      title: 'Supplier On-Time Delivery',
      description: 'On-time delivery performance by supplier',
      dataSource: 'supplier_delivery',
      icon: BarChart2
    },
    {
      id: 'available-6',
      type: 'radar',
      title: 'Supplier Scorecard',
      description: 'Comprehensive supplier performance scorecard',
      dataSource: 'supplier_scorecard',
      icon: BarChart2
    },
    {
      id: 'available-7',
      type: 'line',
      title: 'Quality Rating Trend',
      description: 'Monthly trend of quality ratings',
      dataSource: 'quality_trend',
      icon: LineChartIcon
    },
    {
      id: 'available-8',
      type: 'kpi',
      title: 'Compliance Metrics',
      description: 'Key compliance performance indicators',
      dataSource: 'compliance_metrics',
      icon: CheckCircle
    },
    {
      id: 'available-9',
      type: 'bar',
      title: 'Customs Clearance Time by Country',
      description: 'Average customs clearance time by country',
      dataSource: 'clearance_time',
      icon: BarChart2
    },
    {
      id: 'available-10',
      type: 'pie',
      title: 'Document Compliance Status',
      description: 'Distribution of document compliance status',
      dataSource: 'document_compliance',
      icon: PieChartIcon
    }
  ];
  
  // Get current dashboard
  const currentDashboard = dashboards.find(d => d.id === selectedDashboard) || dashboards[0];
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Add widget to dashboard
  const handleAddWidget = (widget) => {
    // Find the current dashboard
    const dashboard = dashboards.find(d => d.id === selectedDashboard);
    if (!dashboard) return;
    
    // Create a new widget
    const newWidget = {
      id: `widget-${Date.now()}`,
      type: widget.type,
      title: widget.title,
      size: 'medium',
      position: dashboard.widgets.length + 1,
      dataSource: widget.dataSource,
      config: {
        // Default config based on type
        ...(widget.type === 'bar' && {
          xAxis: 'month',
          yAxis: 'value',
          colors: ['#3B82F6']
        }),
        ...(widget.type === 'pie' && {
          dataKey: 'value',
          nameKey: 'name',
          colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
        }),
        ...(widget.type === 'line' && {
          xAxis: 'month',
          yAxis: 'value',
          colors: ['#3B82F6']
        }),
        ...(widget.type === 'radar' && {
          dataKey: 'value',
          nameKey: 'metric',
          colors: ['#3B82F6']
        }),
        ...(widget.type === 'kpi' && {
          metrics: ['totalShipments', 'onTimeDelivery', 'exceptions', 'totalValue']
        })
      }
    };
    
    // Add the widget to the dashboard
    const updatedDashboards = dashboards.map(d => {
      if (d.id === selectedDashboard) {
        return {
          ...d,
          widgets: [...d.widgets, newWidget]
        };
      }
      return d;
    });
    
    setDashboards(updatedDashboards);
    setShowAddWidgetModal(false);
  };
  
  // Remove widget from dashboard
  const handleRemoveWidget = (widgetId) => {
    // Find the current dashboard
    const dashboard = dashboards.find(d => d.id === selectedDashboard);
    if (!dashboard) return;
    
    // Remove the widget
    const updatedDashboards = dashboards.map(d => {
      if (d.id === selectedDashboard) {
        return {
          ...d,
          widgets: d.widgets.filter(w => w.id !== widgetId)
        };
      }
      return d;
    });
    
    setDashboards(updatedDashboards);
  };
  
  // Edit widget
  const handleEditWidget = (widget) => {
    setSelectedWidget(widget);
    setShowEditWidgetModal(true);
  };
  
  // Save edited widget
  const handleSaveWidget = () => {
    if (!selectedWidget) return;
    
    // Update the widget
    const updatedDashboards = dashboards.map(d => {
      if (d.id === selectedDashboard) {
        return {
          ...d,
          widgets: d.widgets.map(w => {
            if (w.id === selectedWidget.id) {
              return selectedWidget;
            }
            return w;
          })
        };
      }
      return d;
    });
    
    setDashboards(updatedDashboards);
    setSelectedWidget(null);
    setShowEditWidgetModal(false);
  };
  
  // Create new dashboard
  const handleCreateDashboard = () => {
    if (!newDashboardName) return;
    
    // Create a new dashboard
    const newDashboard = {
      id: `dashboard-${Date.now()}`,
      name: newDashboardName,
      description: 'Custom dashboard',
      isDefault: false,
      widgets: []
    };
    
    setDashboards([...dashboards, newDashboard]);
    setSelectedDashboard(newDashboard.id);
    setNewDashboardName('');
    setShowCreateDashboardModal(false);
  };
  
  // Delete dashboard
  const handleDeleteDashboard = (dashboardId) => {
    if (dashboards.length <= 1) return; // Don't delete the last dashboard
    
    // Check if it's the default dashboard
    const dashboard = dashboards.find(d => d.id === dashboardId);
    if (dashboard?.isDefault) {
      alert('Cannot delete the default dashboard');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this dashboard?')) {
      const updatedDashboards = dashboards.filter(d => d.id !== dashboardId);
      setDashboards(updatedDashboards);
      
      // If the deleted dashboard was selected, select the first one
      if (selectedDashboard === dashboardId) {
        setSelectedDashboard(updatedDashboards[0].id);
      }
    }
  };
  
  // Set dashboard as default
  const handleSetDefaultDashboard = (dashboardId) => {
    const updatedDashboards = dashboards.map(d => ({
      ...d,
      isDefault: d.id === dashboardId
    }));
    
    setDashboards(updatedDashboards);
  };
  
  // Change widget size
  const handleChangeWidgetSize = (widgetId, size) => {
    // Update the widget size
    const updatedDashboards = dashboards.map(d => {
      if (d.id === selectedDashboard) {
        return {
          ...d,
          widgets: d.widgets.map(w => {
            if (w.id === widgetId) {
              return {
                ...w,
                size
              };
            }
            return w;
          })
        };
      }
      return d;
    });
    
    setDashboards(updatedDashboards);
  };
  
  // Get widget size class
  const getWidgetSizeClass = (size) => {
    switch (size) {
      case 'small':
        return 'col-span-1';
      case 'medium':
        return 'col-span-1 md:col-span-2';
      case 'large':
        return 'col-span-1 md:col-span-4';
      default:
        return 'col-span-1 md:col-span-2';
    }
  };
  
  // Get widget icon
  const getWidgetIcon = (type) => {
    switch (type) {
      case 'bar':
        return <BarChart2 className="w-5 h-5 text-primary-600" />;
      case 'pie':
        return <PieChartIcon className="w-5 h-5 text-primary-600" />;
      case 'line':
        return <LineChartIcon className="w-5 h-5 text-primary-600" />;
      case 'radar':
        return <BarChart2 className="w-5 h-5 text-primary-600" />;
      case 'kpi':
        return <Sliders className="w-5 h-5 text-primary-600" />;
      default:
        return <BarChart2 className="w-5 h-5 text-primary-600" />;
    }
  };
  
  // Mock data for charts
  const getChartData = (dataSource) => {
    switch (dataSource) {
      case 'shipment_metrics':
        return {
          totalShipments: 125,
          onTimeDelivery: 92,
          exceptions: 8,
          totalValue: 1250000
        };
      case 'delivery_performance':
        return [
          { month: 'Jan', onTimePercentage: 88 },
          { month: 'Feb', onTimePercentage: 92 },
          { month: 'Mar', onTimePercentage: 90 },
          { month: 'Apr', onTimePercentage: 94 },
          { month: 'May', onTimePercentage: 91 },
          { month: 'Jun', onTimePercentage: 95 }
        ];
      case 'status_distribution':
        return [
          { name: 'Scheduled', value: 30 },
          { name: 'In Transit', value: 45 },
          { name: 'Delivered', value: 20 },
          { name: 'Delayed', value: 5 }
        ];
      case 'exception_trend':
        return [
          { month: 'Jan', count: 12 },
          { month: 'Feb', count: 8 },
          { month: 'Mar', count: 15 },
          { month: 'Apr', count: 10 },
          { month: 'May', count: 7 },
          { month: 'Jun', count: 5 }
        ];
      case 'supplier_delivery':
        return [
          { supplier: 'TechSupply Inc.', onTime: 95 },
          { supplier: 'Global Electronics', onTime: 88 },
          { supplier: 'Office Plus', onTime: 98 },
          { supplier: 'Industrial Supply Co.', onTime: 75 },
          { supplier: 'Premium Furniture', onTime: 92 }
        ];
      case 'supplier_scorecard':
        return [
          { metric: 'On-Time', value: 95 },
          { metric: 'Quality', value: 92 },
          { metric: 'Response', value: 88 },
          { metric: 'Documentation', value: 96 },
          { metric: 'Cost', value: 85 }
        ];
      case 'quality_trend':
        return [
          { month: 'Jan', rating: 4.2 },
          { month: 'Feb', rating: 4.3 },
          { month: 'Mar', rating: 4.4 },
          { month: 'Apr', rating: 4.5 },
          { month: 'May', rating: 4.6 },
          { month: 'Jun', rating: 4.7 }
        ];
      case 'compliance_metrics':
        return {
          complianceRate: 94,
          avgClearanceTime: 2.3,
          documentsAccuracy: 97,
          dutyPayments: 125000
        };
      case 'clearance_time':
        return [
          { country: 'USA', days: 1.2 },
          { country: 'China', days: 3.5 },
          { country: 'Germany', days: 1.8 },
          { country: 'Japan', days: 2.1 },
          { country: 'Mexico', days: 2.7 }
        ];
      case 'document_compliance':
        return [
          { status: 'Compliant', value: 85 },
          { status: 'Minor Issues', value: 10 },
          { status: 'Non-Compliant', value: 5 }
        ];
      default:
        return [];
    }
  };
  
  // Render widget content
  const renderWidgetContent = (widget) => {
    const data = getChartData(widget.dataSource);
    
    switch (widget.type) {
      case 'kpi':
        return (
          <div className="grid grid-cols-2 gap-4 p-4">
            {widget.dataSource === 'shipment_metrics' && (
              <>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <Package className="w-5 h-5 text-primary-600 mr-2" />
                    <span className="text-sm text-gray-600">Shipments</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">{data.totalShipments}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span className="text-sm text-gray-600">On-Time</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">{data.onTimeDelivery}%</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                    <span className="text-sm text-gray-600">Exceptions</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">{data.exceptions}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Value</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">${(data.totalValue / 1000).toFixed(0)}K</p>
                </div>
              </>
            )}
            
            {widget.dataSource === 'compliance_metrics' && (
              <>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span className="text-sm text-gray-600">Compliance</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">{data.complianceRate}%</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Clearance</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">{data.avgClearanceTime} days</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <FileText className="w-5 h-5 text-purple-600 mr-2" />
                    <span className="text-sm text-gray-600">Docs Accuracy</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">{data.documentsAccuracy}%</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-yellow-600 mr-2" />
                    <span className="text-sm text-gray-600">Duty Payments</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">${(data.dutyPayments / 1000).toFixed(0)}K</p>
                </div>
              </>
            )}
          </div>
        );
      case 'bar':
        return (
          <div className="h-64 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={widget.config.xAxis} />
                <YAxis />
                <Tooltip />
                <Bar dataKey={widget.config.yAxis} fill={widget.config.colors[0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 'pie':
        return (
          <div className="h-64 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey={widget.config.dataKey}
                  nameKey={widget.config.nameKey}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={widget.config.colors[index % widget.config.colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );
      case 'line':
        return (
          <div className="h-64 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={widget.config.xAxis} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey={widget.config.yAxis} stroke={widget.config.colors[0]} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        );
      case 'radar':
        return (
          <div className="h-64 p-4 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <BarChart2 className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>Radar chart visualization</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="h-64 p-4 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <BarChart2 className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>Widget preview not available</p>
            </div>
          </div>
        );
    }
  };
  
  // Colors for charts
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#6366F1'];
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Customization</h1>
          <p className="mt-2 text-gray-600">Create and customize your dashboards</p>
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
            onClick={() => setIsEditing(!isEditing)}
            className={isEditing ? "btn-primary" : "btn-secondary"}
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Layout
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 mr-2" />
                Edit Dashboard
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Dashboard Selector */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center">
              <select
                value={selectedDashboard}
                onChange={(e) => setSelectedDashboard(e.target.value)}
                className="input"
              >
                {dashboards.map(dashboard => (
                  <option key={dashboard.id} value={dashboard.id}>
                    {dashboard.name} {dashboard.isDefault ? '(Default)' : ''}
                  </option>
                ))}
              </select>
              {isEditing && (
                <div className="ml-2 flex space-x-2">
                  <button
                    type="button"
                    onClick={() => handleSetDefaultDashboard(selectedDashboard)}
                    disabled={dashboards.find(d => d.id === selectedDashboard)?.isDefault}
                    className={`p-2 rounded ${
                      dashboards.find(d => d.id === selectedDashboard)?.isDefault ? 
                      'text-gray-300 cursor-not-allowed' : 
                      'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                    title="Set as Default"
                  >
                    <CheckCircle className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteDashboard(selectedDashboard)}
                    disabled={dashboards.length <= 1 || dashboards.find(d => d.id === selectedDashboard)?.isDefault}
                    className={`p-2 rounded ${
                      dashboards.length <= 1 || dashboards.find(d => d.id === selectedDashboard)?.isDefault ? 
                      'text-gray-300 cursor-not-allowed' : 
                      'text-red-500 hover:text-red-700 hover:bg-red-50'
                    }`}
                    title="Delete Dashboard"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {dashboards.find(d => d.id === selectedDashboard)?.description}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {isEditing && (
              <button
                type="button"
                onClick={() => setShowAddWidgetModal(true)}
                className="btn-secondary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Widget
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowCreateDashboardModal(true)}
              className="btn-secondary"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Dashboard
            </button>
            <div className="flex border border-gray-200 rounded-lg">
              <button
                type="button"
                onClick={() => setLayout('grid')}
                className={`p-2 ${layout === 'grid' ? 'bg-primary-50 text-primary-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
                title="Grid Layout"
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLayout('columns')}
                className={`p-2 ${layout === 'columns' ? 'bg-primary-50 text-primary-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
                title="Columns Layout"
              >
                <Columns className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLayout('rows')}
                className={`p-2 ${layout === 'rows' ? 'bg-primary-50 text-primary-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
                title="Rows Layout"
              >
                <Rows className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Dashboard Widgets */}
      <div className={`grid ${
        layout === 'grid' ? 'grid-cols-1 md:grid-cols-4' : 
        layout === 'columns' ? 'grid-cols-1 md:grid-cols-2' : 
        'grid-cols-1'
      } gap-6`}>
        {currentDashboard?.widgets.map((widget) => (
          <div 
            key={widget.id}
            className={`${
              layout === 'grid' ? getWidgetSizeClass(widget.size) : 
              layout === 'columns' ? 'col-span-1' : 
              'col-span-1'
            } bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden`}
          >
            {/* Widget Header */}
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center">
                {getWidgetIcon(widget.type)}
                <h3 className="ml-2 text-lg font-medium text-gray-900">{widget.title}</h3>
              </div>
              
              {isEditing ? (
                <div className="flex space-x-1">
                  <button
                    type="button"
                    onClick={() => handleChangeWidgetSize(widget.id, 'small')}
                    className={`p-1 rounded ${
                      widget.size === 'small' ? 'bg-primary-50 text-primary-600' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Small"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangeWidgetSize(widget.id, 'medium')}
                    className={`p-1 rounded ${
                      widget.size === 'medium' ? 'bg-primary-50 text-primary-600' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Medium"
                  >
                    <Move className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangeWidgetSize(widget.id, 'large')}
                    className={`p-1 rounded ${
                      widget.size === 'large' ? 'bg-primary-50 text-primary-600' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Large"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEditWidget(widget)}
                    className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveWidget(widget.id)}
                    className="p-1 rounded text-gray-400 hover:text-red-600 hover:bg-red-50"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex space-x-1">
                  <button
                    type="button"
                    className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            {/* Widget Content */}
            {renderWidgetContent(widget)}
          </div>
        ))}
        
        {/* Add Widget Placeholder */}
        {isEditing && (
          <div 
            className="col-span-1 md:col-span-2 bg-gray-50 rounded-lg border border-dashed border-gray-300 p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={() => setShowAddWidgetModal(true)}
          >
            <Plus className="w-12 h-12 text-gray-400 mb-2" />
            <p className="text-gray-600 font-medium">Add Widget</p>
            <p className="text-sm text-gray-500 mt-1">Click to add a new widget to your dashboard</p>
          </div>
        )}
      </div>
      
      {/* Empty Dashboard State */}
      {currentDashboard?.widgets.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <BarChart2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-lg font-medium text-gray-900 mb-1">No Widgets Added</h2>
          <p className="text-gray-500 mb-6">
            This dashboard doesn't have any widgets yet. Add widgets to start building your custom dashboard.
          </p>
          <button
            type="button"
            onClick={() => setShowAddWidgetModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add First Widget
          </button>
        </div>
      )}
      
      {/* Add Widget Modal */}
      {showAddWidgetModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Add Widget</h2>
                <button
                  type="button"
                  onClick={() => setShowAddWidgetModal(false)}
                  className="text-gray-400 hover:text-gray-500"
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
                    <div className="flex items-center mb-2">
                      <widget.icon className="w-5 h-5 text-primary-600" />
                      <h3 className="ml-2 text-sm font-medium text-gray-900">{widget.title}</h3>
                    </div>
                    <p className="text-xs text-gray-600">{widget.description}</p>
                    <div className="mt-3 flex items-center text-xs text-primary-600">
                      <Plus className="w-3 h-3 mr-1" />
                      <span>Add to dashboard</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddWidgetModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Edit Widget Modal */}
      {showEditWidgetModal && selectedWidget && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Edit Widget</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditWidgetModal(false);
                    setSelectedWidget(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Widget Title
                  </label>
                  <input
                    type="text"
                    value={selectedWidget.title}
                    onChange={(e) => setSelectedWidget({...selectedWidget, title: e.target.value})}
                    className="input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Widget Size
                  </label>
                  <select
                    value={selectedWidget.size}
                    onChange={(e) => setSelectedWidget({...selectedWidget, size: e.target.value})}
                    className="input"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data Source
                  </label>
                  <select
                    value={selectedWidget.dataSource}
                    onChange={(e) => setSelectedWidget({...selectedWidget, dataSource: e.target.value})}
                    className="input"
                    disabled
                  >
                    <option value="shipment_metrics">Shipment Metrics</option>
                    <option value="delivery_performance">Delivery Performance</option>
                    <option value="status_distribution">Status Distribution</option>
                    <option value="exception_trend">Exception Trend</option>
                    <option value="supplier_delivery">Supplier Delivery</option>
                    <option value="supplier_scorecard">Supplier Scorecard</option>
                    <option value="quality_trend">Quality Trend</option>
                    <option value="compliance_metrics">Compliance Metrics</option>
                    <option value="clearance_time">Clearance Time</option>
                    <option value="document_compliance">Document Compliance</option>
                  </select>
                  <p className="mt-1 text-xs text-gray-500">Data source cannot be changed after widget creation</p>
                </div>
                
                {/* Widget Preview */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preview
                  </label>
                  <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                    <div className="p-3 border-b border-gray-200 flex justify-between items-center">
                      <div className="flex items-center">
                        {getWidgetIcon(selectedWidget.type)}
                        <h3 className="ml-2 text-sm font-medium text-gray-900">{selectedWidget.title}</h3>
                      </div>
                    </div>
                    <div className="h-48">
                      {renderWidgetContent(selectedWidget)}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditWidgetModal(false);
                    setSelectedWidget(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveWidget}
                  className="btn-primary"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Create Dashboard Modal */}
      {showCreateDashboardModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Dashboard</h2>
                <button
                  type="button"
                  onClick={() => setShowCreateDashboardModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dashboard Name
                  </label>
                  <input
                    type="text"
                    value={newDashboardName}
                    onChange={(e) => setNewDashboardName(e.target.value)}
                    className="input"
                    placeholder="Enter dashboard name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    className="input"
                    rows="3"
                    placeholder="Enter dashboard description"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Template
                  </label>
                  <select className="input">
                    <option value="blank">Blank Dashboard</option>
                    <option value="shipment">Shipment Overview</option>
                    <option value="supplier">Supplier Performance</option>
                    <option value="compliance">Compliance Dashboard</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateDashboardModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateDashboard}
                  disabled={!newDashboardName}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Dashboard
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default DashboardCustomization;