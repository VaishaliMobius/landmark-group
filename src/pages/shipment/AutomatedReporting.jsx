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
  FileText, 
  Download, 
  Calendar, 
  RefreshCw, 
  Mail, 
  Clock, 
  Zap, 
  Settings, 
  Plus, 
  X, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Loader2,
  BarChart2,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Table,
  Share2,
  Users,
  Truck,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Filter,
  Search,
  Save,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useShipmentStore from '../../stores/shipmentStore';

function AutomatedReporting() {
  const navigate = useNavigate();
  const { 
    getShipmentAnalytics, 
    getShipmentPerformanceData,
    getExceptionHeatmapData,
    getPredictiveAnalyticsData
  } = useShipmentStore();
  
  const [timeframe, setTimeframe] = useState('month');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showCreateReportModal, setShowCreateReportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [expandedReport, setExpandedReport] = useState(null);
  
  // Mock reports data
  const [reports, setReports] = useState([
    {
      id: 'report-1',
      name: 'Monthly Shipment Performance',
      description: 'Overview of shipment performance metrics for the current month',
      type: 'performance',
      schedule: 'Monthly',
      lastRun: '2024-06-01T10:00:00Z',
      nextRun: '2024-07-01T10:00:00Z',
      recipients: ['logistics@landmark.com', 'operations@landmark.com'],
      charts: [
        { type: 'bar', title: 'On-Time Delivery Performance' },
        { type: 'line', title: 'Exceptions Trend' },
        { type: 'pie', title: 'Shipment Status Distribution' }
      ],
      status: 'active'
    },
    {
      id: 'report-2',
      name: 'Supplier Performance Report',
      description: 'Detailed analysis of supplier performance metrics',
      type: 'supplier',
      schedule: 'Weekly',
      lastRun: '2024-06-07T10:00:00Z',
      nextRun: '2024-06-14T10:00:00Z',
      recipients: ['procurement@landmark.com', 'suppliers@landmark.com'],
      charts: [
        { type: 'bar', title: 'Supplier On-Time Delivery' },
        { type: 'radar', title: 'Supplier Scorecard' },
        { type: 'line', title: 'Quality Trend' }
      ],
      status: 'active'
    },
    {
      id: 'report-3',
      name: 'Customs Compliance Report',
      description: 'Analysis of customs compliance and duty payments',
      type: 'compliance',
      schedule: 'Monthly',
      lastRun: '2024-06-01T10:00:00Z',
      nextRun: '2024-07-01T10:00:00Z',
      recipients: ['compliance@landmark.com', 'finance@landmark.com'],
      charts: [
        { type: 'bar', title: 'Duty Payments by Country' },
        { type: 'pie', title: 'Compliance Status Distribution' },
        { type: 'line', title: 'Clearance Time Trend' }
      ],
      status: 'active'
    },
    {
      id: 'report-4',
      name: 'Exception Analysis Report',
      description: 'Detailed analysis of shipment exceptions and resolutions',
      type: 'exceptions',
      schedule: 'Weekly',
      lastRun: '2024-06-07T10:00:00Z',
      nextRun: '2024-06-14T10:00:00Z',
      recipients: ['operations@landmark.com', 'quality@landmark.com'],
      charts: [
        { type: 'bar', title: 'Exceptions by Type' },
        { type: 'pie', title: 'Exception Status Distribution' },
        { type: 'line', title: 'Resolution Time Trend' }
      ],
      status: 'active'
    },
    {
      id: 'report-5',
      name: 'Cost Analysis Report',
      description: 'Analysis of shipping costs and potential savings',
      type: 'cost',
      schedule: 'Monthly',
      lastRun: '2024-06-01T10:00:00Z',
      nextRun: '2024-07-01T10:00:00Z',
      recipients: ['finance@landmark.com', 'procurement@landmark.com'],
      charts: [
        { type: 'bar', title: 'Shipping Costs by Mode' },
        { type: 'line', title: 'Cost Trend Analysis' },
        { type: 'pie', title: 'Cost Distribution by Region' }
      ],
      status: 'inactive'
    }
  ]);
  
  // Mock report templates
  const reportTemplates = [
    {
      id: 'template-1',
      name: 'Shipment Performance',
      description: 'Overview of shipment performance metrics',
      type: 'performance',
      charts: [
        { type: 'bar', title: 'On-Time Delivery Performance' },
        { type: 'line', title: 'Exceptions Trend' },
        { type: 'pie', title: 'Shipment Status Distribution' }
      ]
    },
    {
      id: 'template-2',
      name: 'Supplier Performance',
      description: 'Analysis of supplier performance metrics',
      type: 'supplier',
      charts: [
        { type: 'bar', title: 'Supplier On-Time Delivery' },
        { type: 'radar', title: 'Supplier Scorecard' },
        { type: 'line', title: 'Quality Trend' }
      ]
    },
    {
      id: 'template-3',
      name: 'Customs Compliance',
      description: 'Analysis of customs compliance and duty payments',
      type: 'compliance',
      charts: [
        { type: 'bar', title: 'Duty Payments by Country' },
        { type: 'pie', title: 'Compliance Status Distribution' },
        { type: 'line', title: 'Clearance Time Trend' }
      ]
    },
    {
      id: 'template-4',
      name: 'Exception Analysis',
      description: 'Analysis of shipment exceptions and resolutions',
      type: 'exceptions',
      charts: [
        { type: 'bar', title: 'Exceptions by Type' },
        { type: 'pie', title: 'Exception Status Distribution' },
        { type: 'line', title: 'Resolution Time Trend' }
      ]
    },
    {
      id: 'template-5',
      name: 'Cost Analysis',
      description: 'Analysis of shipping costs and potential savings',
      type: 'cost',
      charts: [
        { type: 'bar', title: 'Shipping Costs by Mode' },
        { type: 'line', title: 'Cost Trend Analysis' },
        { type: 'pie', title: 'Cost Distribution by Region' }
      ]
    }
  ];
  
  // New report form state
  const [newReport, setNewReport] = useState({
    name: '',
    description: '',
    type: '',
    schedule: 'Monthly',
    recipients: [],
    charts: []
  });
  
  // Schedule form state
  const [scheduleForm, setScheduleForm] = useState({
    schedule: 'Monthly',
    day: '1',
    time: '10:00',
    recipients: []
  });
  
  // Recipient input state
  const [recipientInput, setRecipientInput] = useState('');
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };
  
  // Toggle report expansion
  const toggleReportExpansion = (reportId) => {
    setExpandedReport(expandedReport === reportId ? null : reportId);
  };
  
  // Handle schedule form change
  const handleScheduleFormChange = (field, value) => {
    setScheduleForm({
      ...scheduleForm,
      [field]: value
    });
  };
  
  // Add recipient
  const handleAddRecipient = () => {
    if (!recipientInput || !recipientInput.includes('@')) return;
    
    if (showScheduleModal) {
      setScheduleForm({
        ...scheduleForm,
        recipients: [...scheduleForm.recipients, recipientInput]
      });
    } else {
      setNewReport({
        ...newReport,
        recipients: [...newReport.recipients, recipientInput]
      });
    }
    
    setRecipientInput('');
  };
  
  // Remove recipient
  const handleRemoveRecipient = (email, isScheduleForm = false) => {
    if (isScheduleForm) {
      setScheduleForm({
        ...scheduleForm,
        recipients: scheduleForm.recipients.filter(r => r !== email)
      });
    } else {
      setNewReport({
        ...newReport,
        recipients: newReport.recipients.filter(r => r !== email)
      });
    }
  };
  
  // Save schedule
  const handleSaveSchedule = () => {
    if (!selectedReport) return;
    
    // Update the report with new schedule
    const updatedReports = reports.map(report => {
      if (report.id === selectedReport.id) {
        return {
          ...report,
          schedule: scheduleForm.schedule,
          nextRun: calculateNextRun(scheduleForm.schedule, scheduleForm.day, scheduleForm.time),
          recipients: scheduleForm.recipients
        };
      }
      return report;
    });
    
    setReports(updatedReports);
    setSelectedReport(null);
    setShowScheduleModal(false);
  };
  
  // Calculate next run date based on schedule
  const calculateNextRun = (schedule, day, time) => {
    const now = new Date();
    let nextRun = new Date();
    
    switch (schedule) {
      case 'Daily':
        nextRun.setDate(now.getDate() + 1);
        break;
      case 'Weekly':
        nextRun.setDate(now.getDate() + (7 - now.getDay() + parseInt(day)) % 7);
        break;
      case 'Monthly':
        nextRun.setMonth(now.getMonth() + 1);
        nextRun.setDate(parseInt(day));
        break;
      case 'Quarterly':
        nextRun.setMonth(now.getMonth() + 3);
        nextRun.setDate(parseInt(day));
        break;
      default:
        nextRun.setDate(now.getDate() + 1);
    }
    
    // Set time
    const [hours, minutes] = time.split(':');
    nextRun.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    return nextRun.toISOString();
  };
  
  // Create new report
  const handleCreateReport = () => {
    if (!newReport.name || !newReport.type) return;
    
    // Find the selected template
    const template = reportTemplates.find(t => t.id === newReport.type);
    
    // Create new report
    const newReportObj = {
      id: `report-${Date.now()}`,
      name: newReport.name,
      description: newReport.description,
      type: template.type,
      schedule: newReport.schedule,
      lastRun: null,
      nextRun: calculateNextRun(newReport.schedule, '1', '10:00'),
      recipients: newReport.recipients,
      charts: template.charts,
      status: 'active'
    };
    
    setReports([newReportObj, ...reports]);
    setShowCreateReportModal(false);
    setNewReport({
      name: '',
      description: '',
      type: '',
      schedule: 'Monthly',
      recipients: [],
      charts: []
    });
  };
  
  // Run report now
  const handleRunReport = (report) => {
    // Update the report's last run time
    const updatedReports = reports.map(r => {
      if (r.id === report.id) {
        return {
          ...r,
          lastRun: new Date().toISOString()
        };
      }
      return r;
    });
    
    setReports(updatedReports);
  };
  
  // Toggle report status
  const handleToggleReportStatus = (report) => {
    // Update the report's status
    const updatedReports = reports.map(r => {
      if (r.id === report.id) {
        return {
          ...r,
          status: r.status === 'active' ? 'inactive' : 'active'
        };
      }
      return r;
    });
    
    setReports(updatedReports);
  };
  
  // Delete report
  const handleDeleteReport = (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      setReports(reports.filter(r => r.id !== reportId));
    }
  };
  
  // Get chart icon
  const getChartIcon = (type) => {
    switch (type) {
      case 'bar':
        return <BarChart2 className="w-4 h-4 text-primary-600" />;
      case 'pie':
        return <PieChartIcon className="w-4 h-4 text-primary-600" />;
      case 'line':
        return <LineChartIcon className="w-4 h-4 text-primary-600" />;
      case 'radar':
        return <BarChart2 className="w-4 h-4 text-primary-600" />;
      default:
        return <BarChart2 className="w-4 h-4 text-primary-600" />;
    }
  };
  
  // Get report type icon
  const getReportTypeIcon = (type) => {
    switch (type) {
      case 'performance':
        return <BarChart2 className="w-5 h-5 text-blue-500" />;
      case 'supplier':
        return <Users className="w-5 h-5 text-green-500" />;
      case 'compliance':
        return <CheckCircle className="w-5 h-5 text-purple-500" />;
      case 'exceptions':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'cost':
        return <FileText className="w-5 h-5 text-yellow-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };
  
  // Get schedule badge color
  const getScheduleBadgeColor = (schedule) => {
    switch (schedule) {
      case 'Daily':
        return 'bg-blue-100 text-blue-800';
      case 'Weekly':
        return 'bg-green-100 text-green-800';
      case 'Monthly':
        return 'bg-purple-100 text-purple-800';
      case 'Quarterly':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Automated Reporting</h1>
          <p className="mt-2 text-gray-600">Create, schedule, and manage automated reports</p>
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
            onClick={() => setShowCreateReportModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Report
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
                placeholder="Search reports..."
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
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            
            <select
              className="input"
            >
              <option value="all">All Types</option>
              <option value="performance">Performance</option>
              <option value="supplier">Supplier</option>
              <option value="compliance">Compliance</option>
              <option value="exceptions">Exceptions</option>
              <option value="cost">Cost</option>
            </select>
            
            <select
              className="input"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Reports List */}
      <div className="space-y-4">
        {reports.map((report) => (
          <div 
            key={report.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
          >
            {/* Report Header */}
            <div 
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleReportExpansion(report.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getReportTypeIcon(report.type)}
                    <h3 className="text-lg font-medium text-gray-900">{report.name}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScheduleBadgeColor(report.schedule)}`}>
                      {report.schedule}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(report.status)}`}>
                      {report.status === 'active' ? (
                        <CheckCircle className="w-3 h-3 mr-1" />
                      ) : (
                        <Clock className="w-3 h-3 mr-1" />
                      )}
                      {report.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600">{report.description}</p>
                  
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                    {report.lastRun && (
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Last run: {new Date(report.lastRun).toLocaleString()}</span>
                      </div>
                    )}
                    {report.nextRun && report.status === 'active' && (
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                        <span>Next run: {new Date(report.nextRun).toLocaleString()}</span>
                      </div>
                    )}
                    {report.recipients.length > 0 && (
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-1 text-gray-400" />
                        <span>{report.recipients.length} recipient{report.recipients.length !== 1 ? 's' : ''}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center">
                  {expandedReport === report.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Report Details (Expanded) */}
            {expandedReport === report.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="border-t border-gray-200 p-4 bg-gray-50"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Report Details */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Report Details</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Report Type:</span>
                          <span className="text-sm font-medium text-gray-900 capitalize">{report.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Schedule:</span>
                          <span className="text-sm font-medium text-gray-900">{report.schedule}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Status:</span>
                          <span className="text-sm font-medium text-gray-900 capitalize">{report.status}</span>
                        </div>
                        {report.lastRun && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Last Run:</span>
                            <span className="text-sm font-medium text-gray-900">{new Date(report.lastRun).toLocaleString()}</span>
                          </div>
                        )}
                        {report.nextRun && report.status === 'active' && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Next Run:</span>
                            <span className="text-sm font-medium text-gray-900">{new Date(report.nextRun).toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Recipients */}
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h5 className="text-sm font-medium text-gray-900 mb-2">Recipients</h5>
                        {report.recipients.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {report.recipients.map((email, index) => (
                              <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                {email}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">No recipients configured</p>
                        )}
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="mt-4 flex space-x-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedReport(report);
                          setScheduleForm({
                            schedule: report.schedule,
                            day: '1',
                            time: '10:00',
                            recipients: [...report.recipients]
                          });
                          setShowScheduleModal(true);
                        }}
                        className="btn-secondary text-sm"
                      >
                        <Calendar className="w-4 h-4 mr-1" />
                        Edit Schedule
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRunReport(report)}
                        className="btn-primary text-sm"
                      >
                        <Zap className="w-4 h-4 mr-1" />
                        Run Now
                      </button>
                    </div>
                  </div>
                  
                  {/* Report Content */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Report Content</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <h5 className="text-sm font-medium text-gray-900 mb-3">Included Charts</h5>
                      <div className="space-y-3">
                        {report.charts.map((chart, index) => (
                          <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg">
                            {getChartIcon(chart.type)}
                            <span className="ml-2 text-sm text-gray-900">{chart.title}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedReport(report);
                            setShowShareModal(true);
                          }}
                          className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                        >
                          <Share2 className="w-4 h-4 mr-1" />
                          Share Report
                        </button>
                        <button
                          type="button"
                          className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download Latest
                        </button>
                      </div>
                    </div>
                    
                    {/* Additional Actions */}
                    <div className="mt-4 flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={() => handleToggleReportStatus(report)}
                        className="btn-secondary text-sm"
                      >
                        {report.status === 'active' ? (
                          <>
                            <Clock className="w-4 h-4 mr-1" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Activate
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReport(report.id)}
                        className="btn-danger text-sm"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        ))}
      </div>
      
      {reports.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-lg font-medium text-gray-900 mb-1">No Reports Found</h2>
          <p className="text-gray-500 mb-6">
            You haven't created any automated reports yet.
          </p>
          <button
            type="button"
            onClick={() => setShowCreateReportModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Report
          </button>
        </div>
      )}
      
      {/* Create Report Modal */}
      {showCreateReportModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Report</h2>
                <button
                  type="button"
                  onClick={() => setShowCreateReportModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Name
                  </label>
                  <input
                    type="text"
                    value={newReport.name}
                    onChange={(e) => setNewReport({...newReport, name: e.target.value})}
                    className="input"
                    placeholder="Enter report name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={newReport.description}
                    onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                    className="input"
                    rows="3"
                    placeholder="Enter report description"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Template
                  </label>
                  <select
                    value={newReport.type}
                    onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                    className="input"
                  >
                    <option value="">Select a template...</option>
                    {reportTemplates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name} - {template.description}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Schedule
                  </label>
                  <select
                    value={newReport.schedule}
                    onChange={(e) => setNewReport({...newReport, schedule: e.target.value})}
                    className="input"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Recipients
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      value={recipientInput}
                      onChange={(e) => setRecipientInput(e.target.value)}
                      className="input flex-1"
                      placeholder="Enter email address"
                    />
                    <button
                      type="button"
                      onClick={handleAddRecipient}
                      className="btn-secondary"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {newReport.recipients.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {newReport.recipients.map((email, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {email}
                          <button
                            type="button"
                            onClick={() => handleRemoveRecipient(email)}
                            className="ml-1 text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                {newReport.type && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Included Charts
                    </label>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="space-y-2">
                        {reportTemplates.find(t => t.id === newReport.type)?.charts.map((chart, index) => (
                          <div key={index} className="flex items-center p-2 bg-white rounded-lg">
                            {getChartIcon(chart.type)}
                            <span className="ml-2 text-sm text-gray-900">{chart.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateReportModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateReport}
                  disabled={!newReport.name || !newReport.type}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Report
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Schedule Modal */}
      {showScheduleModal && selectedReport && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Edit Report Schedule</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowScheduleModal(false);
                    setSelectedReport(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report
                  </label>
                  <input
                    type="text"
                    value={selectedReport.name}
                    readOnly
                    className="input bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Frequency
                  </label>
                  <select
                    value={scheduleForm.schedule}
                    onChange={(e) => handleScheduleFormChange('schedule', e.target.value)}
                    className="input"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                  </select>
                </div>
                
                {scheduleForm.schedule === 'Weekly' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Day of Week
                    </label>
                    <select
                      value={scheduleForm.day}
                      onChange={(e) => handleScheduleFormChange('day', e.target.value)}
                      className="input"
                    >
                      <option value="1">Monday</option>
                      <option value="2">Tuesday</option>
                      <option value="3">Wednesday</option>
                      <option value="4">Thursday</option>
                      <option value="5">Friday</option>
                      <option value="6">Saturday</option>
                      <option value="0">Sunday</option>
                    </select>
                  </div>
                )}
                
                {(scheduleForm.schedule === 'Monthly' || scheduleForm.schedule === 'Quarterly') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Day of Month
                    </label>
                    <select
                      value={scheduleForm.day}
                      onChange={(e) => handleScheduleFormChange('day', e.target.value)}
                      className="input"
                    >
                      {[...Array(31)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    value={scheduleForm.time}
                    onChange={(e) => handleScheduleFormChange('time', e.target.value)}
                    className="input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Recipients
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      value={recipientInput}
                      onChange={(e) => setRecipientInput(e.target.value)}
                      className="input flex-1"
                      placeholder="Enter email address"
                    />
                    <button
                      type="button"
                      onClick={handleAddRecipient}
                      className="btn-secondary"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {scheduleForm.recipients.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {scheduleForm.recipients.map((email, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {email}
                          <button
                            type="button"
                            onClick={() => handleRemoveRecipient(email, true)}
                            className="ml-1 text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowScheduleModal(false);
                    setSelectedReport(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveSchedule}
                  className="btn-primary"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Schedule
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Share Report Modal */}
      {showShareModal && selectedReport && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Share Report</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowShareModal(false);
                    setSelectedReport(null);
                  }}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report
                  </label>
                  <input
                    type="text"
                    value={selectedReport.name}
                    readOnly
                    className="input bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Share Link
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      value={`https://landmark.com/reports/${selectedReport.id}`}
                      readOnly
                      className="input rounded-r-none flex-1 bg-gray-50"
                    />
                    <button
                      type="button"
                      className="btn-secondary rounded-l-none border-l-0"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Share Options
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input
                        id="view-only"
                        type="radio"
                        name="share-option"
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                        defaultChecked
                      />
                      <label htmlFor="view-only" className="ml-2 block text-sm text-gray-900">
                        View only
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="view-download"
                        type="radio"
                        name="share-option"
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                      />
                      <label htmlFor="view-download" className="ml-2 block text-sm text-gray-900">
                        View and download
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="view-edit"
                        type="radio"
                        name="share-option"
                        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                      />
                      <label htmlFor="view-edit" className="ml-2 block text-sm text-gray-900">
                        View and edit
                      </label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Addresses
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      value={recipientInput}
                      onChange={(e) => setRecipientInput(e.target.value)}
                      className="input flex-1"
                      placeholder="Enter email address"
                    />
                    <button
                      type="button"
                      onClick={handleAddRecipient}
                      className="btn-secondary"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {scheduleForm.recipients.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {scheduleForm.recipients.map((email, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {email}
                          <button
                            type="button"
                            onClick={() => handleRemoveRecipient(email, true)}
                            className="ml-1 text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowShareModal(false);
                    setSelectedReport(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn-primary"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Report
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default AutomatedReporting;