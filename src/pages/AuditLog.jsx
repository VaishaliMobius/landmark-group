import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  X,
  Search, 
  Filter, 
  Download, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  User, 
  Bell, 
  Zap, 
  BarChart3, 
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Eye,
  ArrowRight,
  Loader2,
  DollarSign,
  Package,
  Truck,
  ShoppingCart,
  Receipt,
  FileBarChart,
  Paperclip,
  ExternalLink,
  MapPin,
  Phone,
  Mail,
  Building
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function AuditLog() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('7days');
  const [userFilter, setUserFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [auditLogs, setAuditLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [showAiInsights, setShowAiInsights] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showTimelineModal, setShowTimelineModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [slaAlertSubscription, setSlaAlertSubscription] = useState(false);
  const [alertFrequency, setAlertFrequency] = useState('daily');
  const [entityDetails, setEntityDetails] = useState(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [activeTab, setActiveTab] = useState('timeline');

  // Mock SLA metrics
  const slaMetrics = {
    overallCompliance: 92.5,
    breachCount: 15,
    avgResolutionTime: 18.3,
    poApprovalCompliance: 94.2,
    exceptionCompliance: 88.7
  };

  // Mock AI insights
  const aiInsights = {
    slaBreachReasons: [
      { reason: 'Approver unavailability', percentage: 45 },
      { reason: 'Incomplete documentation', percentage: 30 },
      { reason: 'System downtime', percentage: 15 },
      { reason: 'Other', percentage: 10 }
    ],
    delayContributors: [
      { entity: 'Finance Department', count: 8 },
      { entity: 'Global Electronics (Vendor)', count: 5 },
      { entity: 'John Smith (Approver)', count: 4 }
    ],
    atRiskItems: [
      { id: 'PO-2024-089', type: 'Purchase Order', dueIn: '6 hours', probability: 85 },
      { id: 'INV-2024-124', type: 'Invoice', dueIn: '12 hours', probability: 72 }
    ]
  };

  // Load audit logs
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockLogs = generateMockAuditLogs();
      setAuditLogs(mockLogs);
      setFilteredLogs(mockLogs);
      setIsLoading(false);
    }, 1500);
  }, []);

  // Filter logs when filters change
  useEffect(() => {
    if (auditLogs.length > 0) {
      let filtered = [...auditLogs];
      
      // Apply search filter
      if (searchTerm) {
        filtered = filtered.filter(log => 
          log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.entityId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.action.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      // Apply user role filter
      if (userFilter !== 'all') {
        filtered = filtered.filter(log => log.role === userFilter);
      }
      
      // Apply action filter
      if (actionFilter !== 'all') {
        filtered = filtered.filter(log => log.action === actionFilter);
      }
      
      // Apply module filter
      if (moduleFilter !== 'all') {
        filtered = filtered.filter(log => log.entityType === moduleFilter);
      }
      
      // Apply date range filter
      const now = new Date();
      let cutoffDate = new Date();
      
      switch (dateRange) {
        case '24hours':
          cutoffDate.setHours(now.getHours() - 24);
          break;
        case '7days':
          cutoffDate.setDate(now.getDate() - 7);
          break;
        case '30days':
          cutoffDate.setDate(now.getDate() - 30);
          break;
        case '90days':
          cutoffDate.setDate(now.getDate() - 90);
          break;
        default:
          // For 'all', no date filtering
          break;
      }
      
      if (dateRange !== 'all') {
        filtered = filtered.filter(log => new Date(log.timestamp) >= cutoffDate);
      }
      
      setFilteredLogs(filtered);
    }
  }, [auditLogs, searchTerm, userFilter, actionFilter, moduleFilter, dateRange]);

  // Generate mock audit logs
  const generateMockAuditLogs = () => {
    const users = [
      { name: 'Sarah Wilson', role: 'Procurement Manager' },
      { name: 'John Anderson', role: 'Administrator' },
      { name: 'Mike Chen', role: 'Procurement Officer' },
      { name: 'Lisa Wang', role: 'Finance Manager' },
      { name: 'David Smith', role: 'Vendor' }
    ];
    
    const actions = ['Created', 'Approved', 'Rejected', 'Modified', 'Escalated', 'Resolved'];
    const entityTypes = ['PO', 'Invoice', 'Shipment', 'Requisition', 'Exception'];
    const statusChanges = [
      'Draft → Pending',
      'Pending → Approved',
      'Pending → Rejected',
      'Approved → Completed',
      'Open → In Progress',
      'In Progress → Resolved'
    ];
    
    const logs = [];
    
    // Generate 100 random logs
    for (let i = 0; i < 100; i++) {
      const user = users[Math.floor(Math.random() * users.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const entityType = entityTypes[Math.floor(Math.random() * entityTypes.length)];
      const entityId = `${entityType}-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
      const statusChange = statusChanges[Math.floor(Math.random() * statusChanges.length)];
      const slaBreach = Math.random() < 0.15; // 15% chance of SLA breach
      
      // Generate a random timestamp within the last 90 days
      const timestamp = new Date();
      timestamp.setDate(timestamp.getDate() - Math.floor(Math.random() * 90));
      
      logs.push({
        id: `LOG-${i + 1}`,
        timestamp: timestamp.toISOString(),
        user: user.name,
        role: user.role,
        action,
        entityType,
        entityId,
        statusChange,
        slaBreach,
        slaTarget: getSlaTarget(entityType, action),
        actualTime: slaBreach ? getSlaTarget(entityType, action) + Math.floor(Math.random() * 24) : Math.floor(Math.random() * getSlaTarget(entityType, action)),
        ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
      });
    }
    
    // Sort by timestamp (newest first)
    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  };

  // Get SLA target based on entity type and action
  const getSlaTarget = (entityType, action) => {
    if (entityType === 'PO' && action === 'Approved') return 24; // 24 hours
    if (entityType === 'Invoice' && action === 'Approved') return 48; // 48 hours
    if (entityType === 'Exception' && action === 'Resolved') return 72; // 72 hours
    return 24; // Default 24 hours
  };

  // Handle export
  const handleExport = (format) => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
      
      // In a real app, this would trigger a file download
      alert(`Audit logs exported as ${format.toUpperCase()}`);
    }, 1500);
  };

  // View timeline for an entity
  const handleViewTimeline = (log) => {
    setSelectedLog(log);
    setActiveTab('timeline');
    setShowTimelineModal(true);
    fetchEntityDetails(log);
  };

  // Fetch entity details
  const fetchEntityDetails = (log) => {
    setIsLoadingDetails(true);
    setEntityDetails(null);
    
    // Simulate API call to fetch entity details
    setTimeout(() => {
      const details = generateMockEntityDetails(log);
      setEntityDetails(details);
      setIsLoadingDetails(false);
    }, 1000);
  };

  // Generate mock entity details based on entity type
  const generateMockEntityDetails = (log) => {
    const { entityType, entityId } = log;
    
    // Common fields
    const commonDetails = {
      id: entityId,
      createdAt: new Date(new Date(log.timestamp).getTime() - Math.random() * 86400000 * 10).toISOString(),
      updatedAt: log.timestamp,
      createdBy: 'Sarah Wilson',
      status: log.statusChange.split('→')[1].trim()
    };
    
    switch (entityType) {
      case 'PO':
        return {
          ...commonDetails,
          type: 'Purchase Order',
          vendor: 'Global Electronics',
          vendorId: 'VEN-002',
          total: 15000 + Math.floor(Math.random() * 10000),
          currency: 'USD',
          paymentTerms: 'Net 30',
          deliveryDate: new Date(new Date().getTime() + Math.random() * 86400000 * 30).toISOString(),
          items: [
            { name: 'Laptop Computers', quantity: 10, unitPrice: 1200, total: 12000 },
            { name: 'Monitors', quantity: 15, unitPrice: 300, total: 4500 },
            { name: 'Keyboards', quantity: 20, unitPrice: 50, total: 1000 }
          ],
          approvers: [
            { name: 'Mike Chen', role: 'Procurement Officer', status: 'Approved', timestamp: new Date(new Date(log.timestamp).getTime() - 86400000).toISOString() },
            { name: 'Sarah Wilson', role: 'Procurement Manager', status: 'Approved', timestamp: log.timestamp }
          ],
          documents: [
            { name: 'PO_Document.pdf', type: 'Purchase Order', uploadedAt: commonDetails.createdAt },
            { name: 'Terms_and_Conditions.pdf', type: 'Terms', uploadedAt: commonDetails.createdAt }
          ],
          notes: 'Standard purchase order for IT equipment. Approved within SLA timeframe.'
        };
      
      case 'Invoice':
        return {
          ...commonDetails,
          type: 'Invoice',
          vendor: 'Global Electronics',
          vendorId: 'VEN-002',
          invoiceNumber: `INV-${Math.floor(Math.random() * 10000)}`,
          poReference: `PO-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
          amount: 12000 + Math.floor(Math.random() * 8000),
          taxAmount: 1000 + Math.floor(Math.random() * 1000),
          totalAmount: 13000 + Math.floor(Math.random() * 9000),
          currency: 'USD',
          dueDate: new Date(new Date().getTime() + Math.random() * 86400000 * 30).toISOString(),
          items: [
            { name: 'Laptop Computers', quantity: 10, unitPrice: 1200, total: 12000 },
            { name: 'Monitors', quantity: 15, unitPrice: 300, total: 4500 }
          ],
          approvers: [
            { name: 'Lisa Wang', role: 'Finance Manager', status: 'Approved', timestamp: log.timestamp }
          ],
          documents: [
            { name: 'Invoice_Document.pdf', type: 'Invoice', uploadedAt: commonDetails.createdAt },
            { name: 'Delivery_Receipt.pdf', type: 'Receipt', uploadedAt: new Date(new Date(commonDetails.createdAt).getTime() + 86400000).toISOString() }
          ],
          notes: 'Invoice matches purchase order. Approved for payment.'
        };
      
      case 'Shipment':
        return {
          ...commonDetails,
          type: 'Shipment',
          referenceNumber: `REF-${Math.floor(Math.random() * 10000)}`,
          supplier: 'Global Electronics',
          supplierId: 'VEN-002',
          origin: {
            country: 'China',
            city: 'Shenzhen',
            port: 'Port of Shenzhen'
          },
          destination: {
            country: 'United States',
            city: 'Los Angeles',
            port: 'Port of Los Angeles'
          },
          mode: 'Ocean',
          carrier: 'Pacific Shipping Lines',
          estimatedDeparture: new Date(new Date().getTime() - Math.random() * 86400000 * 10).toISOString(),
          estimatedArrival: new Date(new Date().getTime() + Math.random() * 86400000 * 20).toISOString(),
          items: [
            { description: 'Laptop Computers', quantity: 100, value: 120000 },
            { description: 'Tablets', quantity: 200, value: 60000 }
          ],
          documents: [
            { name: 'Bill_of_Lading.pdf', type: 'Bill of Lading', uploadedAt: commonDetails.createdAt },
            { name: 'Packing_List.pdf', type: 'Packing List', uploadedAt: commonDetails.createdAt },
            { name: 'Commercial_Invoice.pdf', type: 'Commercial Invoice', uploadedAt: commonDetails.createdAt }
          ],
          events: [
            { timestamp: new Date(new Date().getTime() - 86400000 * 5).toISOString(), event: 'Shipment Created', location: 'Shenzhen, China' },
            { timestamp: new Date(new Date().getTime() - 86400000 * 3).toISOString(), event: 'Departed Port', location: 'Shenzhen, China' },
            { timestamp: new Date().toISOString(), event: 'In Transit', location: 'Pacific Ocean' }
          ],
          notes: 'Shipment is on schedule. No exceptions reported.'
        };
      
      case 'Requisition':
        return {
          ...commonDetails,
          type: 'Requisition',
          title: 'IT Equipment for New Office',
          department: 'IT',
          requestor: 'Mike Chen',
          category: 'Technology',
          totalAmount: 15000 + Math.floor(Math.random() * 10000),
          currency: 'USD',
          items: [
            { name: 'Laptop Computers', quantity: 10, unitPrice: 1200, total: 12000 },
            { name: 'Monitors', quantity: 15, unitPrice: 300, total: 4500 },
            { name: 'Keyboards', quantity: 20, unitPrice: 50, total: 1000 }
          ],
          approvers: [
            { name: 'Sarah Wilson', role: 'Procurement Manager', status: 'Approved', timestamp: log.timestamp }
          ],
          documents: [
            { name: 'Requisition_Form.pdf', type: 'Requisition', uploadedAt: commonDetails.createdAt },
            { name: 'Budget_Approval.pdf', type: 'Approval', uploadedAt: new Date(new Date(commonDetails.createdAt).getTime() + 86400000).toISOString() }
          ],
          notes: 'Requisition for new office equipment. Approved and converted to PO.'
        };
      
      case 'Exception':
        return {
          ...commonDetails,
          type: 'Exception',
          description: 'Invoice amount discrepancy',
          priority: 'High',
          category: 'Financial',
          relatedEntity: `INV-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
          assignedTo: 'Lisa Wang',
          resolution: log.status === 'Resolved' ? 'Adjusted invoice amount to match purchase order' : null,
          resolvedAt: log.status === 'Resolved' ? log.timestamp : null,
          documents: [
            { name: 'Exception_Report.pdf', type: 'Report', uploadedAt: commonDetails.createdAt },
            { name: 'Invoice_Copy.pdf', type: 'Invoice', uploadedAt: commonDetails.createdAt }
          ],
          notes: 'Exception raised due to invoice amount exceeding purchase order by 15%.'
        };
      
      default:
        return commonDetails;
    }
  };

  // Navigate to entity details
  const navigateToEntityDetails = (log) => {
    setShowTimelineModal(false);
    
    // Navigate to the appropriate page based on entity type
    switch (log.entityType) {
      case 'PO':
        navigate('/purchase-orders');
        break;
      case 'Invoice':
        navigate('/invoices');
        break;
      case 'Shipment':
        navigate('/shipment/dashboard');
        break;
      case 'Requisition':
        navigate('/requisitions');
        break;
      case 'Exception':
        navigate('/shipment/automated-exceptions');
        break;
      default:
        navigate('/');
    }
  };

  // Get unique values for filters
  const userRoles = [...new Set(auditLogs.map(log => log.role))];
  const actionTypes = [...new Set(auditLogs.map(log => log.action))];
  const moduleTypes = [...new Set(auditLogs.map(log => log.entityType))];

  // Render entity details based on type
  const renderEntityDetails = () => {
    if (!entityDetails) return null;
    
    switch (entityDetails.type) {
      case 'Purchase Order':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">PO Number</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Vendor</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.vendor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Amount</p>
                  <p className="text-base font-medium text-gray-900">${entityDetails.total.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Payment Terms</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.paymentTerms}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Delivery Date</p>
                  <p className="text-base font-medium text-gray-900">{new Date(entityDetails.deliveryDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Line Items</h3>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {entityDetails.items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.unitPrice.toLocaleString()}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">${item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Total:</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">${entityDetails.total.toLocaleString()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Approval History</h3>
              <div className="space-y-3">
                {entityDetails.approvers.map((approver, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{approver.name}</p>
                        <p className="text-xs text-gray-500">{approver.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{approver.status}</p>
                        <p className="text-xs text-gray-500">{new Date(approver.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {entityDetails.notes && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Notes</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{entityDetails.notes}</p>
                </div>
              </div>
            )}
          </div>
        );
      
      case 'Invoice':
        return (
          <div className="space-y-6">
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Invoice Number</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Vendor</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.vendor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">PO Reference</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.poReference}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Amount</p>
                  <p className="text-base font-medium text-gray-900">${entityDetails.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Due Date</p>
                  <p className="text-base font-medium text-gray-900">{new Date(entityDetails.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Line Items</h3>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {entityDetails.items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.unitPrice.toLocaleString()}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">${item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Subtotal:</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">${entityDetails.amount.toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Tax:</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">${entityDetails.taxAmount.toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Total:</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">${entityDetails.totalAmount.toLocaleString()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Approval History</h3>
              <div className="space-y-3">
                {entityDetails.approvers.map((approver, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{approver.name}</p>
                        <p className="text-xs text-gray-500">{approver.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{approver.status}</p>
                        <p className="text-xs text-gray-500">{new Date(approver.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {entityDetails.notes && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Notes</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{entityDetails.notes}</p>
                </div>
              </div>
            )}
          </div>
        );
      
      case 'Shipment':
        return (
          <div className="space-y-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Shipment Reference</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.referenceNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Supplier</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.supplier}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Mode</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.mode}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Carrier</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.carrier}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Estimated Arrival</p>
                  <p className="text-base font-medium text-gray-900">{new Date(entityDetails.estimatedArrival).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Origin</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{entityDetails.origin.port}</p>
                      <p className="text-sm text-gray-600">{entityDetails.origin.city}, {entityDetails.origin.country}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Destination</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{entityDetails.destination.port}</p>
                      <p className="text-sm text-gray-600">{entityDetails.destination.city}, {entityDetails.destination.country}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Items</h3>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {entityDetails.items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.description}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">${item.value.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Shipment Events</h3>
              <div className="space-y-3">
                {entityDetails.events.map((event, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{event.event}</p>
                        <p className="text-xs text-gray-500">{event.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{new Date(event.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {entityDetails.notes && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Notes</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{entityDetails.notes}</p>
                </div>
              </div>
            )}
          </div>
        );
      
      case 'Requisition':
        return (
          <div className="space-y-6">
            <div className="bg-amber-50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Requisition ID</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Title</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Department</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.department}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Requestor</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.requestor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Amount</p>
                  <p className="text-base font-medium text-gray-900">${entityDetails.totalAmount.toLocaleString()}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Line Items</h3>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {entityDetails.items.map((item, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${item.unitPrice.toLocaleString()}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">${item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">Total:</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">${entityDetails.totalAmount.toLocaleString()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Approval History</h3>
              <div className="space-y-3">
                {entityDetails.approvers.map((approver, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{approver.name}</p>
                        <p className="text-xs text-gray-500">{approver.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{approver.status}</p>
                        <p className="text-xs text-gray-500">{new Date(approver.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {entityDetails.notes && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Notes</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{entityDetails.notes}</p>
                </div>
              </div>
            )}
          </div>
        );
      
      case 'Exception':
        return (
          <div className="space-y-6">
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Exception ID</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Description</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.description}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Priority</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.priority}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Category</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.category}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Related Entity</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.relatedEntity}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Assigned To</p>
                  <p className="text-base font-medium text-gray-900">{entityDetails.assignedTo}</p>
                </div>
                {entityDetails.resolvedAt && (
                  <div>
                    <p className="text-sm font-medium text-gray-500">Resolved At</p>
                    <p className="text-base font-medium text-gray-900">{new Date(entityDetails.resolvedAt).toLocaleString()}</p>
                  </div>
                )}
              </div>
            </div>
            
            {entityDetails.resolution && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Resolution</h3>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{entityDetails.resolution}</p>
                </div>
              </div>
            )}
            
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Related Documents</h3>
              <div className="space-y-3">
                {entityDetails.documents.map((doc, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg flex justify-between items-center">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-400 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                        <p className="text-xs text-gray-500">{doc.type} • {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <button className="text-primary-600 hover:text-primary-800">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {entityDetails.notes && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Notes</h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{entityDetails.notes}</p>
                </div>
              </div>
            )}
          </div>
        );
      
      default:
        return (
          <div className="p-4 text-center">
            <p className="text-gray-600">No details available for this entity type.</p>
          </div>
        );
    }
  };

  // Get unique values for filters
  // const userRoles = [...new Set(auditLogs.map(log => log.role))]; 
  // const actionTypes = [...new Set(auditLogs.map(log => log.action))];
  // const moduleTypes = [...new Set(auditLogs.map(log => log.entityType))];
  

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Audit Log & Compliance</h1>
          <p className="text-gray-600 mt-2">Track user actions, SLA compliance, and system activity</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <div className="relative">
            <button
              onClick={() => handleExport('csv')}
              disabled={isExporting}
              className="btn-secondary"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </>
              )}
            </button>
          </div>
          <button
            onClick={() => setShowAiInsights(!showAiInsights)}
            className={`btn-${showAiInsights ? 'primary' : 'secondary'}`}
          >
            <Zap className="w-4 h-4 mr-2" />
            AI Insights
          </button>
        </div>
      </motion.div>

      {/* SLA Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
      >
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">SLA Compliance</p>
              <p className="text-2xl font-bold text-gray-900">{slaMetrics.overallCompliance}%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">SLA Breaches</p>
              <p className="text-2xl font-bold text-red-600">{slaMetrics.breachCount}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Avg. Resolution</p>
              <p className="text-2xl font-bold text-gray-900">{slaMetrics.avgResolutionTime}h</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">PO Approval SLA</p>
              <p className="text-2xl font-bold text-gray-900">{slaMetrics.poApprovalCompliance}%</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Exception SLA</p>
              <p className="text-2xl font-bold text-gray-900">{slaMetrics.exceptionCompliance}%</p>
            </div>
            <div className="p-3 bg-amber-100 rounded-full">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Audit Log Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`bg-white rounded-lg shadow-sm border border-gray-200 ${showAiInsights ? 'lg:col-span-3' : 'lg:col-span-4'}`}
        >
          {/* Filters */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by user, entity ID, or action..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input pl-10 w-full"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="input"
                >
                  <option value="24hours">Last 24 Hours</option>
                  <option value="7days">Last 7 Days</option>
                  <option value="30days">Last 30 Days</option>
                  <option value="90days">Last 90 Days</option>
                  <option value="all">All Time</option>
                </select>
                
                <button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className="btn-secondary"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  {showAdvancedFilters ? 'Hide Filters' : 'More Filters'}
                </button>
              </div>
            </div>
            
            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 pt-4 border-t border-gray-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      User Role
                    </label>
                    <select
                      value={userFilter}
                      onChange={(e) => setUserFilter(e.target.value)}
                      className="input"
                    >
                      <option value="all">All Roles</option>
                      {userRoles.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Action Type
                    </label>
                    <select
                      value={actionFilter}
                      onChange={(e) => setActionFilter(e.target.value)}
                      className="input"
                    >
                      <option value="all">All Actions</option>
                      {actionTypes.map(action => (
                        <option key={action} value={action}>{action}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Module
                    </label>
                    <select
                      value={moduleFilter}
                      onChange={(e) => setModuleFilter(e.target.value)}
                      className="input"
                    >
                      <option value="all">All Modules</option>
                      {moduleTypes.map(module => (
                        <option key={module} value={module}>{module}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setDateRange('7days');
                      setUserFilter('all');
                      setActionFilter('all');
                      setModuleFilter('all');
                    }}
                    className="btn-secondary"
                  >
                    Reset All Filters
                  </button>
                </div>
              </motion.div>
            )}
          </div>
          
          {/* Audit Log Table */}
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="p-8 text-center">
                <Loader2 className="w-8 h-8 text-primary-600 animate-spin mx-auto mb-4" />
                <p className="text-gray-600">Loading audit logs...</p>
              </div>
            ) : filteredLogs.length === 0 ? (
              <div className="p-8 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No audit logs found</h3>
                <p className="text-gray-600">
                  {searchTerm || userFilter !== 'all' || actionFilter !== 'all' || moduleFilter !== 'all' || dateRange !== 'all' ? 
                    'Try adjusting your filters to see more results.' : 
                    'There are no audit logs in the system yet.'}
                </p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Timestamp
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Entity
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status Change
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      SLA
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredLogs.slice(0, 20).map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-sm font-medium text-gray-900">{log.user}</div>
                          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                            {log.role}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {log.action}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 mr-2">
                            {log.entityType}
                          </span>
                          <span className="text-sm text-gray-900">{log.entityId}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {log.statusChange}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {log.slaBreach ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Breach ({log.actualTime}h / {log.slaTarget}h)
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            On Time ({log.actualTime}h / {log.slaTarget}h)
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleViewTimeline(log)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          {/* Pagination */}
          {filteredLogs.length > 20 && (
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">20</span> of{' '}
                <span className="font-medium">{filteredLogs.length}</span> results
              </div>
              <div className="flex space-x-2">
                <button className="btn-secondary text-sm py-1 px-3">Previous</button>
                <button className="btn-primary text-sm py-1 px-3">Next</button>
              </div>
            </div>
          )}
        </motion.div>
        
        {/* AI Insights Panel */}
        {showAiInsights && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 bg-white rounded-lg shadow-sm border border-gray-200 border-l-4 border-l-primary-500"
          >
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 flex items-center">
                <Zap className="w-5 h-5 mr-2 text-primary-600" />
                AI Insights
              </h2>
            </div>
            
            <div className="p-4 space-y-6">
              {/* SLA Breach Reasons */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Why SLAs Were Breached</h3>
                <div className="space-y-2">
                  {aiInsights.slaBreachReasons.map((reason, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{reason.reason}</span>
                      <div className="flex items-center">
                        <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                          <div 
                            className="h-2 bg-primary-600 rounded-full" 
                            style={{ width: `${reason.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-gray-900">{reason.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Top Delay Contributors */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Top Delay Contributors</h3>
                <div className="space-y-2">
                  {aiInsights.delayContributors.map((contributor, index) => (
                    <div key={index} className="bg-gray-50 p-2 rounded-lg flex justify-between items-center">
                      <span className="text-sm text-gray-900">{contributor.entity}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        {contributor.count} delays
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* At-Risk Items */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Items at SLA Risk</h3>
                <div className="space-y-2">
                  {aiInsights.atRiskItems.map((item, index) => (
                    <div key={index} className="bg-red-50 p-2 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-sm font-medium text-gray-900">{item.id}</span>
                          <p className="text-xs text-gray-600">{item.type}</p>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-800">
                          Due in {item.dueIn}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center">
                        <div className="w-full h-1.5 bg-gray-200 rounded-full">
                          <div 
                            className="h-1.5 bg-red-500 rounded-full" 
                            style={{ width: `${item.probability}%` }}
                          ></div>
                        </div>
                        <span className="ml-2 text-xs font-medium text-gray-900">{item.probability}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* SLA Alert Subscription */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-blue-800 mb-2 flex items-center">
                  <Bell className="w-4 h-4 mr-1" />
                  SLA Breach Alerts
                </h3>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-blue-700">Receive alerts for SLA breaches</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={slaAlertSubscription}
                      onChange={() => setSlaAlertSubscription(!slaAlertSubscription)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
                
                {slaAlertSubscription && (
                  <div>
                    <label className="block text-sm text-blue-700 mb-1">Alert Frequency</label>
                    <select
                      value={alertFrequency}
                      onChange={(e) => setAlertFrequency(e.target.value)}
                      className="input text-sm bg-white border-blue-200"
                    >
                      <option value="realtime">Real-time</option>
                      <option value="daily">Daily Digest</option>
                      <option value="weekly">Weekly Summary</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Entity Details Modal */}
      {showTimelineModal && selectedLog && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedLog.entityType} Details: {selectedLog.entityId}
                </h2>
                <button
                  onClick={() => setShowTimelineModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {/* Tabs */}
              <div className="mb-6 border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === 'details'
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Entity Details
                  </button>
                  <button
                    onClick={() => setActiveTab('timeline')}
                    className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === 'timeline'
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Activity Timeline
                  </button>
                </nav>
              </div>
              
              {/* Tab Content */}
              <div className="space-y-6">
                {activeTab === 'details' ? (
                  isLoadingDetails ? (
                    <div className="py-12 text-center">
                      <Loader2 className="w-8 h-8 text-primary-600 animate-spin mx-auto mb-4" />
                      <p className="text-gray-600">Loading entity details...</p>
                    </div>
                  ) : (
                    renderEntityDetails()
                  )
                ) : (
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                    
                    {/* Generate mock timeline events */}
                    {Array.from({ length: 5 }).map((_, index) => {
                      // Create mock events around the selected log
                      const date = new Date(selectedLog.timestamp);
                      date.setHours(date.getHours() - (4 - index) * 2); // Spread events over time
                      
                      const isCurrent = index === 3; // Make the middle event the current one
                      
                      return (
                        <div key={index} className="mb-8 relative">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                isCurrent ? 'bg-primary-100' : 'bg-gray-100'
                              }`}>
                                {index === 0 ? (
                                  <FileText className={`w-4 h-4 ${isCurrent ? 'text-primary-600' : 'text-gray-500'}`} />
                                ) : index === 1 ? (
                                  <User className={`w-4 h-4 ${isCurrent ? 'text-primary-600' : 'text-gray-500'}`} />
                                ) : index === 2 ? (
                                  <Clock className={`w-4 h-4 ${isCurrent ? 'text-primary-600' : 'text-gray-500'}`} />
                                ) : index === 3 ? (
                                  <CheckCircle className={`w-4 h-4 ${isCurrent ? 'text-primary-600' : 'text-gray-500'}`} />
                                ) : (
                                  <Bell className={`w-4 h-4 ${isCurrent ? 'text-primary-600' : 'text-gray-500'}`} />
                                )}
                              </div>
                            </div>
                            
                            <div className="ml-4 flex-1">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                <div>
                                  <h4 className={`text-base font-medium ${isCurrent ? 'text-primary-600' : 'text-gray-900'}`}>
                                    {index === 0 ? 'Created' : 
                                     index === 1 ? 'Assigned' : 
                                     index === 2 ? 'Review Started' : 
                                     index === 3 ? selectedLog.action : 
                                     'Notification Sent'}
                                  </h4>
                                  <p className="text-sm text-gray-600">
                                    {index === 0 ? 'System' : 
                                     index === 1 ? 'Sarah Wilson' : 
                                     index === 2 ? 'Mike Chen' : 
                                     index === 3 ? selectedLog.user : 
                                     'System'}
                                  </p>
                                </div>
                                
                                <div className="mt-2 sm:mt-0">
                                  <span className="text-sm text-gray-500">
                                    {date.toLocaleString()}
                                  </span>
                                </div>
                              </div>
                              
                              <div className="mt-2 text-sm text-gray-600">
                                {index === 0 ? `${selectedLog.entityType} was created in the system` : 
                                 index === 1 ? `Assigned to ${selectedLog.user} for review` : 
                                 index === 2 ? 'Review process started' : 
                                 index === 3 ? `${selectedLog.statusChange}` : 
                                 'Notification sent to all stakeholders'}
                              </div>
                              
                              {isCurrent && selectedLog.slaBreach && (
                                <div className="mt-2 p-2 bg-red-50 rounded-md">
                                  <div className="flex">
                                    <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                                    <span className="text-sm text-red-700">
                                      SLA Breach: Took {selectedLog.actualTime} hours (Target: {selectedLog.slaTarget} hours)
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowTimelineModal(false)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => navigateToEntityDetails(selectedLog)}
                    className="btn-secondary"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open in {selectedLog.entityType} Module
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default AuditLog;