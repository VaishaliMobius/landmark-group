import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  FileText, 
  ShoppingCart, 
  DollarSign, 
  User,
  Calendar,
  MessageSquare,
  Paperclip,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Download,
  BarChart3,
  Building,
  Briefcase,
  Flag,
  X,
  Plus
} from 'lucide-react';
import { useProcurementStore } from '../../stores/procurementStore';
import { useAuthStore } from '../../stores/authStore';

function PurchaseOrderApproval() {
  const { purchaseOrders, approvals, processApproval, updatePurchaseOrder } = useProcurementStore();
  const { user } = useAuthStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [selectedPO, setSelectedPO] = useState(null);
  const [showDetailView, setShowDetailView] = useState(false);
  const [comment, setComment] = useState('');
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [comments, setComments] = useState([]);

  // Approval workflow mock data
  const [approvalWorkflows, setApprovalWorkflows] = useState({});

  useEffect(() => {
    // Generate mock approval workflows for each PO
    const workflows = {};
    purchaseOrders.forEach(po => {
      // Skip if already has workflow
      if (workflows[po.id]) return;
      
      // Create a workflow based on PO amount
      const amount = po.total;
      let levels = [];
      
      if (amount < 10000) {
        levels = [
          { 
            level: 1, 
            approver: 'David Wilson', 
            role: 'IT Manager', 
            status: po.status === 'approved' ? 'approved' : 'pending',
            date: po.status === 'approved' ? new Date().toISOString() : null
          }
        ];
      } else if (amount < 50000) {
        levels = [
          { 
            level: 1, 
            approver: 'David Wilson', 
            role: 'IT Manager', 
            status: po.status === 'approved' ? 'approved' : Math.random() > 0.5 ? 'approved' : 'pending',
            date: po.status === 'approved' || Math.random() > 0.5 ? new Date(Date.now() - 86400000).toISOString() : null
          },
          { 
            level: 2, 
            approver: 'Taylor Kim', 
            role: 'Finance Director', 
            status: po.status === 'approved' ? 'approved' : 'pending',
            date: po.status === 'approved' ? new Date().toISOString() : null
          }
        ];
      } else {
        levels = [
          { 
            level: 1, 
            approver: 'David Wilson', 
            role: 'IT Manager', 
            status: Math.random() > 0.3 ? 'approved' : 'pending',
            date: Math.random() > 0.3 ? new Date(Date.now() - 172800000).toISOString() : null
          },
          { 
            level: 2, 
            approver: 'Taylor Kim', 
            role: 'Finance Director', 
            status: po.status === 'approved' ? 'approved' : 'pending',
            date: po.status === 'approved' ? new Date(Date.now() - 86400000).toISOString() : null
          },
          { 
            level: 3, 
            approver: 'Sarah Johnson', 
            role: 'CEO', 
            status: 'pending',
            date: null
          }
        ];
      }
      
      workflows[po.id] = {
        currentLevel: levels.findIndex(l => l.status === 'pending') + 1 || levels.length,
        levels
      };
    });
    
    setApprovalWorkflows(workflows);

    // Generate mock comments for POs
    const initialComments = [
      {
        id: 'comment-1',
        poId: 'PO-2024-001',
        author: 'David Wilson',
        text: 'This purchase order aligns with our IT infrastructure upgrade plan for Q2.',
        timestamp: new Date(Date.now() - 172800000).toISOString()
      },
      {
        id: 'comment-2',
        poId: 'PO-2024-002',
        author: 'Taylor Kim',
        text: 'Please verify that these items are within the approved budget for the department.',
        timestamp: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'comment-3',
        poId: 'PO-2024-001',
        author: 'Sarah Johnson',
        text: 'Approved as this is a critical purchase for our operations.',
        timestamp: new Date(Date.now() - 43200000).toISOString()
      }
    ];
    
    setComments(initialComments);
  }, [purchaseOrders]);

  // Filter POs based on search and filters
  const filteredPOs = purchaseOrders.filter(po => {
    const matchesSearch = 
      po.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'pending' && po.status === 'pending') ||
                         (statusFilter === 'approved' && po.status === 'approved') ||
                         (statusFilter === 'rejected' && po.status === 'rejected');
    
    // Determine priority based on amount
    const priority = po.total > 50000 ? 'high' : po.total > 10000 ? 'medium' : 'low';
    const matchesPriority = priorityFilter === 'all' || priorityFilter === priority;
    
    // Date filtering
    const poDate = new Date(po.createdAt);
    const now = new Date();
    const daysDiff = Math.floor((now - poDate) / (1000 * 60 * 60 * 24));
    
    const matchesDate = dateFilter === 'all' || 
                       (dateFilter === 'today' && daysDiff < 1) ||
                       (dateFilter === 'week' && daysDiff < 7) ||
                       (dateFilter === 'month' && daysDiff < 30);
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDate;
  });

  const handleAddComment = () => {
    if (!comment.trim() || !selectedPO) return;
    
    const newComment = {
      id: `comment-${Date.now()}`,
      poId: selectedPO.id,
      author: user.name,
      text: comment,
      timestamp: new Date().toISOString()
    };
    
    setComments(prev => [...prev, newComment]);
    setComment('');
    setShowCommentBox(false);
  };

  const handleApprove = () => {
    if (!selectedPO) return;
    
    setIsSubmitting(true);
    
    // Find the approval for this PO
    const approval = approvals.find(a => 
      a.type === 'purchase_order' && a.documentId === selectedPO.id
    );
    
    setTimeout(() => {
      // Update the approval workflow
      const workflow = {...approvalWorkflows[selectedPO.id]};
      const currentLevel = workflow.currentLevel;
      
      if (currentLevel <= workflow.levels.length) {
        workflow.levels[currentLevel - 1].status = 'approved';
        workflow.levels[currentLevel - 1].date = new Date().toISOString();
        workflow.currentLevel = currentLevel + 1;
        
        setApprovalWorkflows(prev => ({
          ...prev,
          [selectedPO.id]: workflow
        }));
      }
      
      // If this was the final approval
      if (currentLevel >= workflow.levels.length) {
        // Process the approval
        if (approval) {
          processApproval(approval.id, 'approved', comment);
        }
        
        // Update the PO status
        updatePurchaseOrder(selectedPO.id, { 
          status: 'approved',
          approvedAt: new Date().toISOString()
        });
      }
      
      // Add approval comment if provided
      if (comment.trim()) {
        handleAddComment();
      }
      
      setIsSubmitting(false);
      
      // If this was the final approval, close the detail view
      if (currentLevel >= workflow.levels.length) {
        setShowDetailView(false);
        setSelectedPO(null);
      }
    }, 1500);
  };

  const handleReject = () => {
    if (!selectedPO) return;
    
    setIsSubmitting(true);
    
    // Find the approval for this PO
    const approval = approvals.find(a => 
      a.type === 'purchase_order' && a.documentId === selectedPO.id
    );
    
    setTimeout(() => {
      // Update the approval workflow
      const workflow = {...approvalWorkflows[selectedPO.id]};
      const currentLevel = workflow.currentLevel;
      
      if (currentLevel <= workflow.levels.length) {
        workflow.levels[currentLevel - 1].status = 'rejected';
        workflow.levels[currentLevel - 1].date = new Date().toISOString();
        
        setApprovalWorkflows(prev => ({
          ...prev,
          [selectedPO.id]: workflow
        }));
      }
      
      // Process the approval
      if (approval) {
        processApproval(approval.id, 'rejected', comment);
      }
      
      // Update the PO status
      updatePurchaseOrder(selectedPO.id, { 
        status: 'rejected',
        rejectedAt: new Date().toISOString()
      });
      
      // Add rejection comment if provided
      if (comment.trim()) {
        handleAddComment();
      }
      
      setIsSubmitting(false);
      setShowDetailView(false);
      setSelectedPO(null);
    }, 1500);
  };

  const handleAddAttachment = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    // Create mock attachments
    const newAttachments = files.map(file => ({
      id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedBy: user.name,
      uploadedAt: new Date().toISOString(),
      url: URL.createObjectURL(file)
    }));
    
    setAttachments(prev => [...prev, ...newAttachments]);
    setShowAttachmentModal(false);
  };

  const getPriorityBadge = (amount) => {
    const priority = amount > 50000 ? 'high' : amount > 10000 ? 'medium' : 'low';
    
    switch (priority) {
      case 'high':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <Flag className="w-3 h-3 mr-1" />
            High
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Flag className="w-3 h-3 mr-1" />
            Medium
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <Flag className="w-3 h-3 mr-1" />
            Low
          </span>
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Clock className="w-3 h-3 mr-1" />
            Awaiting Approval
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const renderApprovalWorkflow = (poId) => {
    const workflow = approvalWorkflows[poId];
    if (!workflow) return null;
    
    return (
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Approval Workflow</h3>
        <div className="relative">
          {workflow.levels.map((level, index) => (
            <div key={level.level} className="mb-8 relative">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    level.status === 'approved' ? 'bg-green-100' :
                    level.status === 'rejected' ? 'bg-red-100' :
                    workflow.currentLevel === level.level ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    {level.status === 'approved' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : level.status === 'rejected' ? (
                      <XCircle className="w-5 h-5 text-red-600" />
                    ) : workflow.currentLevel === level.level ? (
                      <Clock className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  
                  {/* Vertical line connecting steps */}
                  {index < workflow.levels.length - 1 && (
                    <div className={`absolute left-5 top-10 w-0.5 h-16 ${
                      level.status === 'approved' ? 'bg-green-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
                
                <div className="ml-4 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <h4 className="text-base font-medium text-gray-900">Level {level.level}</h4>
                      <p className="text-sm text-gray-600">{level.approver} ({level.role})</p>
                    </div>
                    
                    <div className="flex items-center mt-2 sm:mt-0">
                      {level.status === 'approved' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Approved
                        </span>
                      ) : level.status === 'rejected' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          <XCircle className="w-3 h-3 mr-1" />
                          Rejected
                        </span>
                      ) : workflow.currentLevel === level.level ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          <Clock className="w-3 h-3 mr-1" />
                          Pending
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          <Clock className="w-3 h-3 mr-1" />
                          Waiting
                        </span>
                      )}
                      
                      {level.date && (
                        <span className="ml-2 text-xs text-gray-500">{new Date(level.date).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                  
                  {level.status === 'approved' && level.date && (
                    <div className="mt-2 text-sm text-gray-600">
                      <p>Approved on {new Date(level.date).toLocaleString()}</p>
                    </div>
                  )}
                  
                  {level.status === 'rejected' && level.date && (
                    <div className="mt-2 text-sm text-gray-600">
                      <p>Rejected on {new Date(level.date).toLocaleString()}</p>
                    </div>
                  )}
                  
                  {workflow.currentLevel === level.level && user && user.name === level.approver && (
                    <div className="mt-3 flex space-x-3">
                      <button
                        onClick={() => {
                          setShowCommentBox(true);
                        }}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <MessageSquare className="w-3 h-3 mr-1" />
                        Add Comment
                      </button>
                      <button
                        onClick={handleReject}
                        disabled={isSubmitting}
                        className="inline-flex items-center px-3 py-1.5 border border-red-300 text-xs font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                      >
                        <XCircle className="w-3 h-3 mr-1" />
                        Reject
                      </button>
                      <button
                        onClick={handleApprove}
                        disabled={isSubmitting}
                        className="inline-flex items-center px-3 py-1.5 border border-green-300 text-xs font-medium rounded-md text-green-700 bg-white hover:bg-green-50"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approve
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderComments = (poId) => {
    const poComments = comments.filter(c => c.poId === poId);
    
    if (poComments.length === 0) return null;
    
    return (
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Comments</h3>
        <div className="space-y-4">
          {poComments.map(comment => (
            <div key={comment.id} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="font-medium text-gray-900">{comment.author}</span>
                <span className="text-sm text-gray-500">{new Date(comment.timestamp).toLocaleString()}</span>
              </div>
              <p className="mt-2 text-gray-700">{comment.text}</p>
            </div>
          ))}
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
          <h1 className="text-3xl font-bold text-gray-900">Purchase Order Approval</h1>
          <p className="text-gray-600 mt-2">Review and approve purchase orders in your approval queue</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-secondary">
            <BarChart3 className="w-4 h-4 mr-2" />
            Approval Analytics
          </button>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search purchase orders by PO number, vendor, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-3">
              <div className="min-w-[140px]">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Awaiting Approval</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              
              <div className="min-w-[140px]">
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              
              <div className="min-w-[140px]">
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-sm text-gray-600">
                {filteredPOs.length} of {purchaseOrders.length} purchase orders
              </span>
              <button 
                onClick={() => setShowFilterPanel(!showFilterPanel)}
                className="btn-secondary"
              >
                <Filter className="w-4 h-4 mr-2" />
                {showFilterPanel ? 'Hide Filters' : 'More Filters'}
              </button>
            </div>
          </div>
          
          {/* Advanced Filters Panel */}
          {showFilterPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 p-4 rounded-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <select className="input">
                    <option value="">All Departments</option>
                    <option value="IT">IT</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Operations">Operations</option>
                    <option value="Finance">Finance</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount Range
                  </label>
                  <div className="flex space-x-2">
                    <input type="number" placeholder="Min" className="input w-1/2" />
                    <input type="number" placeholder="Max" className="input w-1/2" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Created By
                  </label>
                  <input type="text" placeholder="Search by creator" className="input" />
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <button className="btn-primary text-sm">
                  Apply Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Purchase Orders List */}
      {!showDetailView ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    PO Number
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created By
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPOs.map((po) => {
                  // Determine department based on requisition or mock data
                  const department = po.department || 'IT';
                  // Determine creator
                  const creator = po.createdBy || 'Mariah Scott';
                  
                  return (
                    <tr key={po.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {po.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {po.vendor}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {department}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {creator}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ${po.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {getPriorityBadge(po.total)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {getStatusBadge(po.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => {
                            setSelectedPO(po);
                            setShowDetailView(true);
                          }}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {filteredPOs.length === 0 && (
            <div className="text-center py-12">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No purchase orders found</h3>
              <p className="text-gray-600">
                {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all' || dateFilter !== 'all'
                  ? 'Try adjusting your search criteria or filters to find what you\'re looking for.'
                  : 'There are no purchase orders requiring your attention at this time.'}
              </p>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Back Button */}
          <button
            onClick={() => {
              setShowDetailView(false);
              setSelectedPO(null);
            }}
            className="flex items-center text-primary-600 hover:text-primary-700"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back to List
          </button>
          
          {/* PO Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedPO.id}</h2>
                  <div className="ml-3">
                    {getStatusBadge(selectedPO.status)}
                  </div>
                </div>
                <p className="text-gray-600 mt-1">
                  Created on {new Date(selectedPO.createdAt).toLocaleDateString()} by Mariah Scott
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center">
                {getPriorityBadge(selectedPO.total)}
                <button className="ml-4 btn-secondary text-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </div>
          
          {/* PO Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Vendor Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Building className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{selectedPO.vendor}</p>
                      <p className="text-sm text-gray-600">Vendor ID: {selectedPO.vendorId || 'VEN-001'}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <User className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Contact Person</p>
                      <p className="text-sm text-gray-600">John Smith, Account Manager</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <DollarSign className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Payment Terms</p>
                      <p className="text-sm text-gray-600">{selectedPO.paymentTerms || 'Net 30'}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Order Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Briefcase className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Department</p>
                      <p className="text-sm text-gray-600">{selectedPO.department || 'IT'}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Delivery Date</p>
                      <p className="text-sm text-gray-600">{selectedPO.deliveryDate || 'Not specified'}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <DollarSign className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Total Amount</p>
                      <p className="text-sm text-gray-600">${selectedPO.total.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Line Items */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Line Items</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Item Description
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantity
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Unit Price
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {selectedPO.items && selectedPO.items.map((item, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${item.unitPrice.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ${item.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan="3" className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                      Total:
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${selectedPO.total.toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
          
          {/* Approval Workflow */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {renderApprovalWorkflow(selectedPO.id)}
            
            {/* Comments Section */}
            {renderComments(selectedPO.id)}
            
            {/* Comment Box */}
            {showCommentBox && (
              <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Add Comment</h4>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="3"
                  className="input w-full"
                  placeholder="Enter your comments here..."
                ></textarea>
                <div className="mt-3 flex justify-end space-x-3">
                  <button
                    onClick={() => setShowCommentBox(false)}
                    className="btn-secondary text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowAttachmentModal(true)}
                    className="btn-secondary text-sm"
                  >
                    <Paperclip className="w-4 h-4 mr-2" />
                    Attach Files
                  </button>
                  <button
                    onClick={handleAddComment}
                    disabled={!comment.trim()}
                    className="btn-primary text-sm"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Add Comment
                  </button>
                </div>
              </div>
            )}
            
            {/* Attachments */}
            {attachments.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Attachments</h4>
                <div className="space-y-2">
                  {attachments.map(attachment => (
                    <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                          <p className="text-xs text-gray-500">
                            {(attachment.size / 1024).toFixed(2)} KB • Uploaded by {attachment.uploadedBy}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-gray-400 hover:text-gray-600">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-gray-600">
                          <Download className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setAttachments(attachments.filter(a => a.id !== attachment.id))}
                          className="text-gray-400 hover:text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="mt-6 pt-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowDetailView(false);
                  setSelectedPO(null);
                }}
                className="btn-secondary"
              >
                Close
              </button>
              
              {selectedPO.status === 'pending' && (
                <>
                  <button
                    onClick={() => setShowCommentBox(true)}
                    className="btn-secondary"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Add Comment
                  </button>
                  <button
                    onClick={handleReject}
                    disabled={isSubmitting}
                    className="btn-danger"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleApprove}
                    disabled={isSubmitting}
                    className="btn-success"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Attachment Modal */}
      {showAttachmentModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Attach Files</h2>
                <button
                  onClick={() => setShowAttachmentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Paperclip className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-primary-600 hover:text-primary-500">
                      Click to upload or drag and drop
                    </span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      multiple
                      onChange={handleAddAttachment}
                    />
                  </label>
                  <p className="text-xs text-gray-500">
                    PDF, Word, Excel, JPG, PNG up to 10MB
                  </p>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowAttachmentModal(false)}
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

// Helper component for back button
const ChevronLeft = ({ className }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  );
};

export default PurchaseOrderApproval;